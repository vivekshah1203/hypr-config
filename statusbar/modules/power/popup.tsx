import { Gtk } from "ags/gtk4"
import { shutdown, lock, signOut } from "./service"

function closeEnclosingPopover(widget: Gtk.Widget): void {
    const ancestor = widget.get_ancestor(Gtk.Popover.$gtype)
    if (ancestor instanceof Gtk.Popover) {
        ancestor.popdown()
    }
}

export default function PowerPopup() {
    return (
        <box orientation={Gtk.Orientation.VERTICAL} spacing={8} cssClasses={["popup-content", "power-popup"]}>
            <button
                cssClasses={["popup-button", "shutdown-btn"]}
                onClicked={(self) => {
                    void shutdown()
                    try { closeEnclosingPopover(self) } catch (e) { console.error(e) }
                }}
            >
                <box spacing={8} halign={Gtk.Align.START}>
                    <image iconName="system-shutdown-symbolic" />
                    <label label="Shutdown" />
                </box>
            </button>

            <button
                cssClasses={["popup-button", "lock-btn"]}
                onClicked={(self) => {
                    void lock()
                    try { closeEnclosingPopover(self) } catch (e) { console.error(e) }
                }}
            >
                <box spacing={8} halign={Gtk.Align.START}>
                    <image iconName="system-lock-screen-symbolic" />
                    <label label="Lock" />
                </box>
            </button>

            <button
                cssClasses={["popup-button", "signout-btn"]}
                onClicked={(self) => {
                    void signOut()
                    try { closeEnclosingPopover(self) } catch (e) { console.error(e) }
                }}
            >
                <box spacing={8} halign={Gtk.Align.START}>
                    <image iconName="system-log-out-symbolic" />
                    <label label="Log Off" />
                </box>
            </button>
        </box>
    )
}
