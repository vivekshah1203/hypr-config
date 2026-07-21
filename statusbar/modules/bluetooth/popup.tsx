import { Gtk } from "ags/gtk4"
import { For, With, createBinding, createComputed, createState, type Accessor } from "ags"
import AstalBluetooth from "gi://AstalBluetooth"

import bluetooth, { deviceDisplayName, deviceIconName, deviceTypeLabel } from "./service"
import { bluetoothConfig } from "./config"
import type { BluetoothDeviceSection } from "./types"
import { pairingRequest, accept, reject } from "./AgentService"

/** Closes the enclosing popover, when auto-close is enabled in config. */
function closeEnclosingPopover(widget: Gtk.Widget): void {
    if (!bluetoothConfig.autoClosePopup) return

    const ancestor = widget.get_ancestor(Gtk.Popover.$gtype)
    if (ancestor instanceof Gtk.Popover) ancestor.popdown()
}

function StatusMessage({ text }: { text: string }) {
    return (
        <box class="bluetooth-status-message" valign={Gtk.Align.CENTER} vexpand halign={Gtk.Align.CENTER}>
            <label label={text} wrap halign={Gtk.Align.CENTER} justify={Gtk.Justification.CENTER} />
        </box>
    )
}

function ErrorBanner() {
    const message = bluetooth.errorMessageState

    return (
        <revealer
            revealChild={message.as((value) => value !== null)}
            transitionType={
                bluetoothConfig.animations ? Gtk.RevealerTransitionType.SLIDE_DOWN : Gtk.RevealerTransitionType.NONE
            }
        >
            <box class="bluetooth-error-banner">
                <label label={message.as((value) => value ?? "")} wrap hexpand xalign={0} />
            </box>
        </revealer>
    )
}

function PairingRequestBanner() {
    const request = pairingRequest

    return (
        <revealer
            revealChild={request.as((value) => value !== null)}
            transitionType={
                bluetoothConfig.animations ? Gtk.RevealerTransitionType.SLIDE_DOWN : Gtk.RevealerTransitionType.NONE
            }
        >
            <With value={request}>
                {(req) => {
                    if (!req) return <box />

                    return (
                        <box class="bluetooth-pairing-banner" orientation={Gtk.Orientation.VERTICAL} spacing={8}>
                            <label class="popup-title" label="Pairing Request" />
                            <label
                                class="pairing-message"
                                wrap
                                label={
                                    req.type === "confirmation"
                                        ? `Confirm pairing with ${req.deviceName}?\nPasskey: ${req.passkey}`
                                        : `Authorize connection from ${req.deviceName}?`
                                }
                            />
                            <box spacing={8} halign={Gtk.Align.CENTER}>
                                <button class="popup-button" onClicked={() => accept()}>
                                    <label label="Accept" />
                                </button>
                                <button class="popup-button" onClicked={() => reject()}>
                                    <label label="Reject" />
                                </button>
                            </box>
                        </box>
                    )
                }}
            </With>
        </revealer>
    )
}

function PowerRow() {
    return (
        <box class="bluetooth-power-row" spacing={8}>
            <label class="popup-title" hexpand xalign={0} label="Bluetooth" />
            <switch
                active={bluetooth.poweredState}
                sensitive={bluetooth.adapterState.as((adapter) => adapter !== null)}
                onStateSet={(_self, state) => {
                    bluetooth.setPowered(state)
                    return true
                }}
            />
        </box>
    )
}

function ScanRow() {
    const discovering = bluetooth.discoveringState
    const enabled = createComputed(
        (track) => track(bluetooth.poweredState) && track(bluetooth.adapterState) !== null,
    )

    return (
        <button class="popup-button" hexpand sensitive={enabled} onClicked={() => bluetooth.toggleScan()}>
            <box spacing={6} halign={Gtk.Align.CENTER}>
                <Gtk.Spinner spinning={discovering} visible={discovering} />
                <label label={discovering.as((value) => (value ? "Scanning…" : "Scan for Devices"))} />
            </box>
        </button>
    )
}

function RemoveButton({ device }: { device: AstalBluetooth.Device }) {
    const [confirming, setConfirming] = createState(false)

    return (
        <With value={confirming}>
            {(isConfirming) =>
                isConfirming ? (
                    <box class="bluetooth-confirm-row" spacing={4}>
                        <button
                            class="popup-button"
                            onClicked={() => {
                                bluetooth.removeDevice(device)
                                setConfirming(false)
                            }}
                        >
                            <label label="Remove?" />
                        </button>
                        <button class="popup-button" onClicked={() => setConfirming(false)}>
                            <label label="Cancel" />
                        </button>
                    </box>
                ) : (
                    <button class="popup-button" onClicked={() => setConfirming(true)}>
                        <label label="Remove" />
                    </button>
                )
            }
        </With>
    )
}

function DeviceActions({
    device,
    section,
    busy,
}: {
    device: AstalBluetooth.Device
    section: BluetoothDeviceSection
    busy: Accessor<boolean>
}) {
    const sensitive = busy.as((value) => !value)

    if (section === "connected") {
        return (
            <button
                class="popup-button"
                sensitive={sensitive}
                onClicked={() => bluetooth.disconnect(device)}
            >
                <label label="Disconnect" />
            </button>
        )
    }

    if (section === "paired") {
        return (
            <box spacing={6}>
                <button
                    class="popup-button"
                    sensitive={sensitive}
                    onClicked={(self) => {
                        bluetooth.connect(device).then(() => closeEnclosingPopover(self))
                    }}
                >
                    <label label="Connect" />
                </button>
                <RemoveButton device={device} />
            </box>
        )
    }

    return (
        <button class="popup-button" sensitive={sensitive} onClicked={() => bluetooth.pair(device)}>
            <label label="Pair" />
        </button>
    )
}

function DeviceRow({ device, section }: { device: AstalBluetooth.Device; section: BluetoothDeviceSection }) {
    const aliasBinding = createBinding(device, "alias")
    const name = aliasBinding.as(() => deviceDisplayName(device))

    const iconBinding = createBinding(device, "icon")
    const icon = iconBinding.as(deviceIconName)
    const typeLabel = iconBinding.as(deviceTypeLabel)

    const batteryBinding = createBinding(device, "batteryPercentage")
    const trustedBinding = createBinding(device, "trusted")

    const state = bluetooth.deviceStateAccessor(device)
    const busy = state.as((value) => value === "connecting" || value === "disconnecting" || value === "pairing")

    const metaLine = createComputed((track) => {
        switch (track(state)) {
            case "connecting":
                return "Connecting…"
            case "disconnecting":
                return "Disconnecting…"
            case "pairing":
                return "Pairing…"
            case "failed":
                return "Connection failed"
            default:
                break
        }

        const parts: string[] = []
        if (bluetoothConfig.showDeviceType) parts.push(track(typeLabel))

        if (bluetoothConfig.showBattery) {
            const battery = track(batteryBinding)
            if (battery >= 0) parts.push(`${battery}%`)
        }

        if (track(trustedBinding)) parts.push("Trusted")

        return parts.join(" · ")
    })

    return (
        <box class="bluetooth-device-row" spacing={10}>
            <image class="bluetooth-device-icon" iconName={icon} valign={Gtk.Align.CENTER} />

            <box orientation={Gtk.Orientation.VERTICAL} spacing={2} hexpand valign={Gtk.Align.CENTER}>
                <label class="bluetooth-device-name" xalign={0} label={name} />
                <label
                    class="popup-subtitle"
                    xalign={0}
                    label={metaLine}
                    visible={metaLine.as((value) => value.length > 0)}
                />
            </box>

            <DeviceActions device={device} section={section} busy={busy} />
        </box>
    )
}

function DeviceSection({ title, section }: { title: string; section: BluetoothDeviceSection }) {
    const devicesState =
        section === "connected"
            ? bluetooth.connectedDevicesState
            : section === "paired"
              ? bluetooth.pairedDevicesState
              : bluetooth.availableDevicesState

    const visibleDevices = devicesState.as((devices) => devices.slice(0, bluetoothConfig.maxVisibleDevices))
    const hiddenCount = devicesState.as((devices) => Math.max(0, devices.length - bluetoothConfig.maxVisibleDevices))
    const isEmpty = devicesState.as((devices) => devices.length === 0)

    return (
        <box
            orientation={Gtk.Orientation.VERTICAL}
            spacing={4}
            visible={isEmpty.as((value) => !value)}
        >
            <label class="popup-subtitle" xalign={0} label={title} />

            <box orientation={Gtk.Orientation.VERTICAL} spacing={2}>
                <For each={visibleDevices} id={(device) => device.address}>
                    {(device) => <DeviceRow device={device} section={section} />}
                </For>
            </box>

            <label
                class="bluetooth-section-more"
                xalign={0}
                visible={hiddenCount.as((value) => value > 0)}
                label={hiddenCount.as((value) => `+${value} more`)}
            />
        </box>
    )
}

function DeviceList() {
    const totalDevices = createComputed(
        (track) =>
            track(bluetooth.connectedDevicesState).length +
            track(bluetooth.pairedDevicesState).length +
            track(bluetooth.availableDevicesState).length,
    )

    const showLoading = createComputed((track) => track(bluetooth.initializingState) && track(totalDevices) === 0)
    const showEmpty = createComputed((track) => !track(bluetooth.initializingState) && track(totalDevices) === 0)
    const showSections = totalDevices.as((count) => count > 0)

    return (
        <box orientation={Gtk.Orientation.VERTICAL} vexpand>
            <box visible={showLoading}>
                <StatusMessage text="Loading devices…" />
            </box>

            <box visible={showEmpty}>
                <StatusMessage text="Bluetooth is enabled. Press Scan to discover nearby devices." />
            </box>

            <scrolledwindow visible={showSections} vexpand hscrollbarPolicy={Gtk.PolicyType.NEVER}>
                <box orientation={Gtk.Orientation.VERTICAL} spacing={10}>
                    <DeviceSection title="Connected Devices" section="connected" />
                    <DeviceSection title="Paired Devices" section="paired" />
                    <DeviceSection title="Available Devices" section="available" />
                </box>
            </scrolledwindow>
        </box>
    )
}

export default function BluetoothPopup() {
    const isAvailable = bluetooth.adapterState.as((adapter) => adapter !== null)

    return (
        <box
            cssClasses={["popup-content"]}
            orientation={Gtk.Orientation.VERTICAL}
            spacing={10}
        >
            <PowerRow />
            <ErrorBanner />
            <PairingRequestBanner />

            <box orientation={Gtk.Orientation.VERTICAL} spacing={10} vexpand visible={isAvailable}>
                <ScanRow />
                <DeviceList />
            </box>

            <box vexpand visible={isAvailable.as((value) => !value)}>
                <StatusMessage text="No Bluetooth adapter found on this system." />
            </box>
        </box>
    )
}
