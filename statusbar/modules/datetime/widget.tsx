import { Gtk } from "ags/gtk4"

import { time, date } from "./service"
import { datetimeConfig } from "./config"
import DateTimePopup from "./popup"

export default function DateTimeWidget() {
    return (
        <menubutton
            $type="end"
            hexpand={false}
            halign={Gtk.Align.CENTER}
            tooltipText={datetimeConfig.tooltip}
            cssClasses={["status-button"]}
        >
            <box 
                orientation={Gtk.Orientation.VERTICAL} 
                spacing={0} 
                valign={Gtk.Align.CENTER} 
                halign={Gtk.Align.CENTER} 
                cssClasses={["datetime-box"]}
            >
                <label label={time} cssClasses={["datetime-time"]} />
                <label label={date} cssClasses={["datetime-date"]} />
            </box>

            <popover>
                <DateTimePopup />
            </popover>
        </menubutton>
    )
}
