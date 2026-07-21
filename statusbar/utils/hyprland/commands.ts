import Hyprland from "gi://AstalHyprland"

const hyprland = Hyprland.get_default()

/**
 * Generic Hyprland dispatcher wrapper.
 * All Hyprland commands should go through this function.
 */
function dispatch(command: string, args: string): void {
    hyprland.dispatch(command, args)
}

/**
 * Switch to a workspace.
 */


export function switchWorkspace(id: number): void {
    hyprland.message(
        `dispatch hl.dsp.focus({ workspace = ${id} })`,
    )
}


/**
 * Move the focused window to a workspace.
 */
export function moveWindowToWorkspace(id: number): void {
    dispatch("movetoworkspace", `${id}`)
}

/**
 * Focus a monitor.
 */
export function focusMonitor(id: number): void {
    dispatch("focusmonitor", `${id}`)
}
