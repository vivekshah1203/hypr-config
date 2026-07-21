--------------------------------------------------------------------------------
-- Workspace Behavior & Smart Gaps Rules
--
-- Responsibility: Configure "no gaps when only" / smart gaps rules and workspace
-- layout constraints.
--------------------------------------------------------------------------------

-- Smart Gaps: Remove outer/inner gaps when a single tiled window occupies the workspace
hl.workspace_rule({
    workspace = "w[tv1]",
    gaps_out = 0,
    gaps_in  = 0,
})

-- Smart Gaps: Remove gaps when a window is in fullscreen mode
hl.workspace_rule({
    workspace = "f[1]",
    gaps_out = 0,
    gaps_in  = 0,
})
