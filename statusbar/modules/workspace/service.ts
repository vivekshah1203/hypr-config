import { createBinding } from "ags"
import Hyprland from "gi://AstalHyprland"

export const hyprland = Hyprland.get_default()

export const focusedWorkspace = createBinding(
    hyprland,
    "focusedWorkspace",
)

export const workspaces = createBinding(
    hyprland,
    "workspaces",
)
