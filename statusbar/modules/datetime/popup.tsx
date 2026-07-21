import { Gtk } from "ags/gtk4"

export default function DateTimePopup() {
    return (
        <box cssClasses={["popup-content"]}>
            <Gtk.Calendar />
        </box>
    )
}
