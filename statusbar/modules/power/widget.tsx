import { Gtk } from "ags/gtk4"
import { powerConfig } from "./config"
import PowerPopup from "./popup"

export default function PowerWidget() {
    return (
        <menubutton
            $type="start"
            hexpand={false}
            halign={Gtk.Align.CENTER}
            tooltipText={powerConfig.tooltip}
            cssClasses={["status-button"]}
        >
            <label label={powerConfig.icon} cssClasses={["status-icon"]} />

            <popover>
                <PowerPopup />
            </popover>
        </menubutton>
    )
}
