--------------------------------------------------------------------------------
-- Global Window Constraint Rules
--
-- Responsibility: Define non-application-specific global window rules (e.g. suppress
-- maximize requests across all apps, fix XWayland un-focused drag issues).
--------------------------------------------------------------------------------

-- Global Rule: Suppress Maximize Requests Across All Applications
hl.window_rule({
    name  = "suppress-maximize-events",
    match = { class = ".*" },
    suppress_event = "maximize",
})

-- Global Rule: Fix Dragging Issues with Unfocused XWayland Windows
hl.window_rule({
    name  = "fix-xwayland-drags",
    match = {
        class      = "^$",
        title      = "^$",
        xwayland   = true,
        float      = true,
        fullscreen = false,
        pin        = false,
    },
    no_focus = true,
})

-- Global Utility Rule: Hyprland Run Window Placement
hl.window_rule({
    name  = "move-hyprland-run",
    match = { class = "hyprland-run" },
    move  = "20 monitor_h-120",
    float = true,
})
