import { Gtk } from "ags/gtk4"
import { workspaceConfig } from "./config"
import { state } from "./controller"
import WorkspaceButton from "./WorkspaceButton"

export default function WorkspaceWidget() {
    // Pre-build all buttons once — never destroy/recreate them
    const allButtons = Array.from(
        { length: workspaceConfig.count },
        (_, i) => {
            const id = i + 1
            const visible = state.as(s => s.expanded || s.activeId === id)
            return <WorkspaceButton id={id} visible={visible} />
        }
    )

    return (
        <box
        halign={Gtk.Align.START}
        spacing={workspaceConfig.spacing}
        >
        {allButtons}
        </box>
    )
}
