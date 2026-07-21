import { Gtk } from "ags/gtk4"

import bluetooth from "./service"
import BluetoothPopup from "./popup"
import type { BluetoothPowerState } from "./types"

const STATE_ICONS: Record<BluetoothPowerState, string> = {
    unavailable: "bluetooth-disabled-symbolic",
    off: "bluetooth-disabled-symbolic",
    on: "bluetooth-symbolic",
    scanning: "bluetooth-symbolic",
    connecting: "bluetooth-symbolic",
    connected: "bluetooth-active-symbolic",
    error: "bluetooth-disabled-symbolic",
}

const STATE_TOOLTIPS: Record<BluetoothPowerState, string> = {
    unavailable: "Bluetooth unavailable",
    off: "Bluetooth off — right click to enable",
    on: "Bluetooth on — no device connected",
    scanning: "Bluetooth: scanning for devices…",
    connecting: "Bluetooth: connecting…",
    connected: "Bluetooth connected",
    error: "Bluetooth error",
}

/**
 * Status bar entry point. Left click (the MenuButton default) opens the
 * popup; right click toggles adapter power directly, without opening
 * anything, via a secondary-button GestureClick added in `$`.
 */
export default function BluetoothWidget() {
    const status = bluetooth.statusState

    return (
        <menubutton
            cssClasses={status.as((state) => ["status-button", state])}
            tooltipText={status.as((state) => STATE_TOOLTIPS[state])}
            $={(self) => {
                const rightClick = new Gtk.GestureClick({ button: 3 })
                rightClick.connect("pressed", () => bluetooth.togglePower())
                self.add_controller(rightClick)
            }}
        >
            <popover>
                <BluetoothPopup />
            </popover>

            <box valign={Gtk.Align.CENTER}>
                <image iconName={status.as((state) => STATE_ICONS[state])} cssClasses={["status-icon"]} />
            </box>
        </menubutton>
    )
}
