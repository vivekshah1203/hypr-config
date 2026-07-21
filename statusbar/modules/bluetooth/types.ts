/**
 * Configuration surface for the Bluetooth module.
 * Kept as a plain interface so `config.ts` stays the single source of truth
 * (mirrors the pattern used by DateTimeConfig / WorkspaceConfig).
 */
export interface BluetoothConfig {
    /** Tooltip shown on the status bar button when no more specific status text applies. */
    tooltip: string

    /** Fixed width of the popup, in pixels. */
    popupWidth: number
    /** Fixed height of the popup, in pixels. */
    popupHeight: number

    /** Maximum number of devices rendered per section before the rest are summarised. */
    maxVisibleDevices: number

    /** Show battery percentage on device rows, when the device reports one. */
    showBattery: boolean
    /** Show the derived device type (Headphones, Mouse, Phone, ...) on device rows. */
    showDeviceType: boolean

    /** Enable reveal/fade transitions inside the popup. */
    animations: boolean
    /** Close the popup automatically after a successful connection. */
    autoClosePopup: boolean
}

/**
 * Overall status of the Bluetooth subsystem, used to drive the status bar
 * button's icon, CSS state class and tooltip.
 */
export type BluetoothPowerState =
    | "unavailable" // no adapter present on this machine
    | "off"
    | "on"
    | "scanning"
    | "connecting" // at least one device is mid-connection
    | "connected" // at least one device is connected, nothing else in-flight
    | "error"

/**
 * Per-device lifecycle state, derived from the live Astal device properties
 * plus locally tracked in-flight actions (Astal does not expose a single
 * "state" field for a device, so this is composed in the service layer).
 */
export type BluetoothDeviceState =
    | "disconnected"
    | "connecting"
    | "disconnecting"
    | "connected"
    | "pairing"
    | "failed"

/** Which section of the popup a device row is being rendered for. */
export type BluetoothDeviceSection = "connected" | "paired" | "available"
