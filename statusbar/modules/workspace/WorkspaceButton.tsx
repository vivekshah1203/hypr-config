import { Gtk } from "ags/gtk4"
import { type Accessor, createComputed } from "ags"

import {
    state,
    toggleExpanded,
    selectWorkspace,
} from "./controller"

type WorkspaceButtonProps = {
    id: number
    visible?: Accessor<boolean>
}

export default function WorkspaceButton({
    id,
    visible,
}: WorkspaceButtonProps) {
    const icon = createComputed((track) => {
        const s = track(state)
        const isActive = s.activeId === id
        const isOccupied = s.workspaces.some(ws => ws.id === id)

        if (isActive) {
            return ""
        } else if (isOccupied) {
            return ""
        } else {
            return ""
        }
    })

    return (
        <button
            visible={visible}
            onClicked={() => {
                const currentId = id

                if (state().activeId === currentId) {
                    toggleExpanded()
                } else {
                    selectWorkspace(currentId)
                }
            }}
            $={(self: Gtk.Button) => {
                // Flexible gesture setup to support future Show Desktop (Right Click) implementation
                const rightClick = new Gtk.GestureClick({ button: 3 })
                rightClick.connect("pressed", () => {
                    // Placeholder: Right click to show desktop will be implemented here
                })
                self.add_controller(rightClick)
            }}
            cssClasses={state.as(s => s.activeId === id ? ["status-button", "active"] : ["status-button"])}
            tooltipText={`Workspace ${id}`}
        >
            <label
                halign={Gtk.Align.CENTER}
                label={icon}
                cssClasses={["status-icon"]}
            />
        </button>
    )
}
