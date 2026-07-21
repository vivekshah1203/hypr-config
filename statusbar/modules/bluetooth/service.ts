import AstalBluetooth from "gi://AstalBluetooth"
import { Accessor, createBinding, createComputed, createState, type Setter } from "ags"
import * as AgentService from "./AgentService"
import type { BluetoothDeviceState, BluetoothPowerState } from "./types"
import FlightModeService from "../network/services/FlightModeService"

// How long a per-device "failed" flag or a global error message stays
// visible before it clears itself. Keeps the UI from getting stuck showing
// a stale error after a transient BlueZ failure.
const ERROR_DISPLAY_MS = 5000

// How long to show "Loading devices…" after startup, giving Astal's D-Bus
// proxy a moment to finish its initial sync with BlueZ before we're willing
// to claim the device list is definitely empty.
const STARTUP_GRACE_MS = 400

// Astal's Bluetooth singleton exposes GObject properties for everything we
// need (power, discovery, device list, per-device connected/paired/battery),
// each with its own "notify::" signal, so most of the reactive plumbing
// below is just `createBinding`, with no manual polling.
//
// The one thing Astal does not expose as a bindable aggregate is "is any
// device currently connecting/pairing", since that depends on per-device
// signals whose set of source objects changes as devices come and go. For
// that we track device signal subscriptions manually, the same way
// WifiService.ts already does for its saved-networks refresh: connect on
// add, disconnect on remove, so nothing leaks.

/** Human friendly labels for the icon names BlueZ commonly reports. */
const DEVICE_TYPE_LABELS: Record<string, string> = {
    "audio-card": "Speaker",
    "audio-headset": "Headset",
    "audio-headphones": "Headphones",
    "camera-photo": "Camera",
    "camera-video": "Camera",
    "computer": "Computer",
    "input-gaming": "Game Controller",
    "input-keyboard": "Keyboard",
    "input-mouse": "Mouse",
    "input-tablet": "Tablet",
    "modem": "Modem",
    "multimedia-player": "Media Player",
    "network-wireless": "Wireless Adapter",
    "phone": "Phone",
    "printer": "Printer",
    "scanner": "Scanner",
    "video-display": "Display",
}

const FALLBACK_DEVICE_TYPE = "Device"
const FALLBACK_DEVICE_ICON = "bluetooth-symbolic"

/** Maps a raw BlueZ icon name (e.g. "audio-headset") to a friendly type label. */
export function deviceTypeLabel(icon: string): string {
    return DEVICE_TYPE_LABELS[icon] ?? FALLBACK_DEVICE_TYPE
}

/** Maps a raw BlueZ icon name to a symbolic GTK icon name. */
export function deviceIconName(icon: string): string {
    return icon ? `${icon}-symbolic` : FALLBACK_DEVICE_ICON
}

/** Preferred display name for a device: alias falls back to name, then a placeholder. */
export function deviceDisplayName(device: AstalBluetooth.Device): string {
    return device.alias || device.name || "Unknown Device"
}

/**
 * Small reactive "set of addresses" helper, used to track which devices are
 * currently pairing / connecting / disconnecting / failed locally. Astal
 * does not expose these as device properties, so we own this bookkeeping in
 * one place instead of duplicating it four times over.
 */
function createAddressFlagState() {
    const [state, setState] = createState(new Set<string>())

    function set(address: string, value: boolean): void {
        setState((prev) => {
            if (prev.has(address) === value) return prev
            const next = new Set(prev)
            if (value) next.add(address)
            else next.delete(address)
            return next
        })
    }

    function stateFor(address: string): Accessor<boolean> {
        return state.as((addresses) => addresses.has(address))
    }

    return { set, stateFor }
}

class BluetoothService {
    private readonly bluetooth: AstalBluetooth.Bluetooth

    // Direct bindings to Astal-native properties.
    private readonly poweredBinding: Accessor<boolean>
    private readonly connectedBinding: Accessor<boolean>
    private readonly adapterBinding: Accessor<AstalBluetooth.Adapter | null>
    private readonly discoveringBinding: Accessor<boolean | null>
    private readonly devicesBinding: Accessor<AstalBluetooth.Device[]>

    // Bumped whenever a tracked device's connected/paired/connecting state
    // changes, so list derivations (connected/paired/available) and the
    // "is anything connecting" check stay correct even when the `devices`
    // array reference itself hasn't changed.
    private readonly revision: Accessor<number>
    private readonly setRevision: Setter<number>

    // Locally tracked in-flight actions, keyed by device address.
    private readonly pairing = createAddressFlagState()
    private readonly connectingLocally = createAddressFlagState()
    private readonly disconnectingLocally = createAddressFlagState()
    private readonly failed = createAddressFlagState()

    private readonly errorMessage: Accessor<string | null>
    private readonly setErrorMessage: Setter<string | null>
    private errorTimeoutId: ReturnType<typeof setTimeout> | null = null
    private readonly failedTimeoutIds = new Map<string, ReturnType<typeof setTimeout>>()

    // A short startup grace period so the popup can show "Loading devices…"
    // instead of "no devices" while Astal's D-Bus proxy finishes its first
    // sync with BlueZ, rather than claiming an empty list with a certainty
    // we don't actually have yet.
    private readonly initializing: Accessor<boolean>
    private readonly setInitializing: Setter<boolean>

    // Derived device lists. Computed once and cached here rather than
    // recomputed on every access, since multiple parts of the popup read
    // them (per-section rows, and the total count used for the empty state).
    private readonly connectedDevices: Accessor<AstalBluetooth.Device[]>
    private readonly pairedDevices: Accessor<AstalBluetooth.Device[]>
    private readonly availableDevices: Accessor<AstalBluetooth.Device[]>

    // Combined status used to drive the status bar button, cached for the
    // same reason as the device lists above.
    private readonly status: Accessor<BluetoothPowerState>

    private readonly deviceSignalIds = new Map<AstalBluetooth.Device, number[]>()

    private readonly onTrackedDeviceChanged = (): void => {
        this.setRevision(n => n + 1)
    }

    constructor() {
        this.bluetooth = AstalBluetooth.Bluetooth.get_default()

        this.poweredBinding = createBinding(this.bluetooth, "isPowered")
        this.connectedBinding = createBinding(this.bluetooth, "isConnected")
        this.adapterBinding = createBinding(this.bluetooth, "adapter")
        this.discoveringBinding = createBinding(this.bluetooth, "adapter", "discovering")
        this.devicesBinding = createBinding(this.bluetooth, "devices")

        const [revision, setRevision] = createState(0)
        this.revision = revision
        this.setRevision = setRevision

        const [errorMessage, setErrorMessage] = createState<string | null>(null)
        this.errorMessage = errorMessage
        this.setErrorMessage = setErrorMessage

        const [initializing, setInitializing] = createState(true)
        this.initializing = initializing
        this.setInitializing = setInitializing

        this.connectedDevices = this.categoryState((device) => device.connected)
        this.pairedDevices = this.categoryState((device) => device.paired && !device.connected)
        this.availableDevices = this.categoryState((device) => !device.paired)

        this.status = createComputed((track) => {
            const adapter = track(this.adapterBinding)
            if (!adapter) return "unavailable"

            if (track(this.errorMessage)) return "error"
            if (!track(this.poweredBinding)) return "off"
            if (track(this.discoveringBinding) ?? false) return "scanning"

            track(this.revision)
            if (this.bluetooth.devices.some((device) => device.connecting)) return "connecting"

            if (track(this.connectedBinding)) return "connected"
            return "on"
        })

        for (const device of this.bluetooth.devices) {
            this.trackDevice(device)
        }

        this.bluetooth.connect("device-added", (_source, device) => this.trackDevice(device))
        this.bluetooth.connect("device-removed", (_source, device) => this.untrackDevice(device))

        setTimeout(() => this.setInitializing(false), STARTUP_GRACE_MS)
        void AgentService.register().catch(error => {
            console.error("[Bluetooth] Failed to register agent:", error)
        })
    }

    // ---- device signal bookkeeping -------------------------------------

    private trackDevice(device: AstalBluetooth.Device): void {
        if (this.deviceSignalIds.has(device))
            return

            const ids = [
                device.connect("notify::connecting", this.onTrackedDeviceChanged),

                device.connect("notify::connected", this.onTrackedDeviceChanged),

                device.connect("notify::paired", () => {
                    this.onTrackedDeviceChanged()
                    void this.onDevicePaired(device)
                }),
            ]

            this.deviceSignalIds.set(device, ids)
    }

    private untrackDevice(device: AstalBluetooth.Device): void {
        const ids = this.deviceSignalIds.get(device)
        if (!ids) return

        for (const id of ids) device.disconnect(id)
        this.deviceSignalIds.delete(device)
        this.onTrackedDeviceChanged()
    }

    // ---- top level reactive state ---------------------------------------

    get isAvailable(): boolean {
        return this.bluetooth.adapter !== null
    }

    get poweredState(): Accessor<boolean> {
        return this.poweredBinding
    }

    get adapterState(): Accessor<AstalBluetooth.Adapter | null> {
        return this.adapterBinding
    }

    get discoveringState(): Accessor<boolean> {
        return this.discoveringBinding.as((value) => value ?? false)
    }

    get devicesState(): Accessor<AstalBluetooth.Device[]> {
        return this.devicesBinding
    }

    get initializingState(): Accessor<boolean> {
        return this.initializing
    }

    get errorMessageState(): Accessor<string | null> {
        return this.errorMessage
    }

    /** Devices currently connected. */
    get connectedDevicesState(): Accessor<AstalBluetooth.Device[]> {
        return this.connectedDevices
    }

    /** Paired devices that are not currently connected. */
    get pairedDevicesState(): Accessor<AstalBluetooth.Device[]> {
        return this.pairedDevices
    }

    /** Devices seen (usually via scanning) that have not been paired yet. */
    get availableDevicesState(): Accessor<AstalBluetooth.Device[]> {
        return this.availableDevices
    }

    private categoryState(predicate: (device: AstalBluetooth.Device) => boolean): Accessor<AstalBluetooth.Device[]> {
        return createComputed((track) => {
            track(this.revision)
            return track(this.devicesBinding).filter(predicate)
        })
    }

    /** Combined status used to drive the status bar button. */
    get statusState(): Accessor<BluetoothPowerState> {
        return this.status
    }

    /** Composed lifecycle state for a single device row. */
    deviceStateAccessor(device: AstalBluetooth.Device): Accessor<BluetoothDeviceState> {
        const connectedBinding = createBinding(device, "connected")
        const pairingState = this.pairing.stateFor(device.address)
        const connectingState = this.connectingLocally.stateFor(device.address)
        const disconnectingState = this.disconnectingLocally.stateFor(device.address)
        const failedState = this.failed.stateFor(device.address)

        return createComputed((track) => {
            if (track(pairingState)) return "pairing"
            if (track(connectingState)) return "connecting"
            if (track(disconnectingState)) return "disconnecting"
            if (track(failedState)) return "failed"
            if (track(connectedBinding)) return "connected"
            return "disconnected"
        })
    }

    // ---- actions ----------------------------------------------------------

    /** Powers the adapter on or off. No-op when there is no adapter. */
    setPowered(powered: boolean): void {
        const adapter = this.bluetooth.adapter
        if (!adapter) {
            this.setError("No Bluetooth adapter found")
            return
        }

        try {
            adapter.powered = powered
        } catch (error) {
            console.error("[Bluetooth] Failed to change power state:", error)
            this.setError("Failed to change Bluetooth power state")
        }
    }

    /** Toggles adapter power. Used by the status bar button's right click. */
    togglePower(): void {
        if (!this.bluetooth.adapter) {
            this.setError("No Bluetooth adapter found")
            return
        }
        this.bluetooth.toggle()
    }

    /** Starts discovery. No-op if already scanning or unavailable. */
    scan(): void {
        if (FlightModeService.enabled) return
        const adapter = this.bluetooth.adapter
        if (!adapter) {
            this.setError("No Bluetooth adapter found")
            return
        }
        if (adapter.discovering) return

        try {
            adapter.start_discovery()
        } catch (error) {
            console.error("[Bluetooth] Failed to start scan:", error)
            this.setError("Scan failed")
        }
    }

    /** Stops discovery. No-op if not currently scanning. */
    stopScan(): void {
        const adapter = this.bluetooth.adapter
        if (!adapter?.discovering) return

        try {
            adapter.stop_discovery()
        } catch (error) {
            console.error("[Bluetooth] Failed to stop scan:", error)
        }
    }

    toggleScan(): void {
        if (this.bluetooth.adapter?.discovering) this.stopScan()
        else this.scan()
    }

    /** Connects to a paired device. Ignored if already connected/connecting. */
    async connect(device: AstalBluetooth.Device): Promise<void> {
        if (device.connected || device.connecting)
            return

            const address = device.address
            this.connectingLocally.set(address, true)
            this.failed.set(address, false)

            try {
                console.log("[Bluetooth] Connecting:", device.alias)

                await new Promise<void>((resolve, reject) => {
                    device.connect_device((_, result) => {
                        try {
                            device.connect_device_finish(result)
                            resolve()
                        } catch (error) {
                            reject(error)
                        }
                    })
                })

                console.log("[Bluetooth] Connected:", device.alias)
            } catch (error) {
                console.error("[Bluetooth] Connect failed:", error)
                this.markFailed(address)
            } finally {
                this.connectingLocally.set(address, false)
            }
    }

    /** Disconnects a connected device. Ignored if not connected. */
    async disconnect(device: AstalBluetooth.Device): Promise<void> {
        if (!device.connected)
            return

            const address = device.address
            this.disconnectingLocally.set(address, true)

            try {
                console.log("[Bluetooth] Disconnecting:", device.alias)

                await new Promise<void>((resolve, reject) => {
                    device.disconnect_device((_, result) => {
                        try {
                            device.disconnect_device_finish(result)
                            resolve()
                        } catch (error) {
                            reject(error)
                        }
                    })
                })

                console.log("[Bluetooth] Disconnected:", device.alias)
            } catch (error) {
                console.error("[Bluetooth] Disconnect failed:", error)
                this.markFailed(address)
            } finally {
                this.disconnectingLocally.set(address, false)
            }
    }

    /**
     * Initiates pairing.
     *
     * Astal's Bluetooth binding does not currently expose BlueZ's pairing
     * agent (org.bluez.Agent1), so there is no hook here for PIN/passkey
     * confirmation dialogs - `Device.pair()` is a fire-and-forget call that
     * succeeds for "just works" pairing and fails otherwise. The call is
     * intentionally isolated to this one method so that once Astal exposes
     * an agent API, wiring up a confirmation dialog only means changing
     * this function, not any of the UI calling it.
     */
    pair(device: AstalBluetooth.Device): void {
        if (device.paired || device.connecting) return

            const address = device.address
            this.pairing.set(address, true)
            this.failed.set(address, false)

            try {
                device.pair()
            } catch (error) {
                console.error(
                    `[Bluetooth] Failed to pair ${deviceDisplayName(device)}:`,
                              error,
                )

                this.markFailed(address)
                this.pairing.set(address, false)
            }
    }

    /** Cancels an in-progress pairing attempt. */
    cancelPairing(device: AstalBluetooth.Device): void {
        try {
            device.cancel_pairing()
        } catch (error) {
            console.error(`[Bluetooth] Failed to cancel pairing for ${deviceDisplayName(device)}:`, error)
        } finally {
            this.pairing.set(device.address, false)
        }
    }

    /** Removes a paired device. Callers are expected to confirm with the user first. */
    removeDevice(device: AstalBluetooth.Device): void {
        try {
            this.bluetooth.adapter?.remove_device(device)
        } catch (error) {
            console.error(`[Bluetooth] Failed to remove ${deviceDisplayName(device)}:`, error)
            this.setError("Failed to remove device")
        }
    }

    private async onDevicePaired(device: AstalBluetooth.Device): Promise<void> {
        if (!device.paired)
            return

            try {
                if (!device.trusted) {
                    device.trusted = true
                }

                if (!device.connected && !device.connecting) {
                    await this.connect(device)
                }
            } catch (error) {
                console.error(
                    `[Bluetooth] Failed to finalize pairing for ${deviceDisplayName(device)}:`,
                              error,
                )

                this.markFailed(device.address)
            } finally {
                this.pairing.set(device.address, false)
            }
    }

    // ---- error helpers ------------------------------------------------

    private markFailed(address: string): void {
        this.failed.set(address, true)

        const existing = this.failedTimeoutIds.get(address)
        if (existing) clearTimeout(existing)

        const timeoutId = setTimeout(() => {
            this.failed.set(address, false)
            this.failedTimeoutIds.delete(address)
        }, ERROR_DISPLAY_MS)

        this.failedTimeoutIds.set(address, timeoutId)
    }

    private setError(message: string): void {
        this.setErrorMessage(message)

        if (this.errorTimeoutId) clearTimeout(this.errorTimeoutId)
        this.errorTimeoutId = setTimeout(() => {
            this.setErrorMessage(null)
            this.errorTimeoutId = null
        }, ERROR_DISPLAY_MS)
    }
}

export default new BluetoothService()
