import { Gtk } from "ags/gtk4"
import { createComputed } from "ags"
import {
    batteryIcon,
    percentage,
    charging,
} from "./service"
import BatteryPopup from "./popup"

export default function BatteryWidget() {
    const tooltip = createComputed((track) => {
        const pct = track(percentage)
        const isCharging = track(charging)
        const pctRound = Math.round(pct * 100)
        return `Battery: ${pctRound}% ${isCharging ? "[Charging]" : "[Discharging]"}`
    })

    return (
        <menubutton
            $type="end"
            hexpand={false}
            halign={Gtk.Align.CENTER}
            tooltipText={tooltip}
            cssClasses={["status-button"]}
        >
            <box valign={Gtk.Align.CENTER}>
                <image iconName={batteryIcon} cssClasses={["status-icon"]} />
            </box>

            <popover>
                <BatteryPopup />
            </popover>
        </menubutton>
    )
}
