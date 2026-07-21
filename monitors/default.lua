--------------------------------------------------------------------------------
-- Primary Monitor Profile Definition
--
-- Responsibility: Define display resolution, refresh rate, scale, position, and
-- fallback auto-configuration for connected monitors.
--------------------------------------------------------------------------------

-- Primary / Internal Laptop Display Configuration
hl.monitor({
    output   = "eDP-1",
    mode     = "preferred",
    position = "0x0",
    scale    = 1.0,
})

-- Default Fallback for Unconfigured / External Displays (Hotplugged Monitors)
hl.monitor({
    output   = "",
    mode     = "preferred",
    position = "auto",
    scale    = 1.0,
})
