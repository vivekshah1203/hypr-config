--------------------------------------------------------------------------------
-- Monitors Profile Abstraction
--
-- Responsibility: Define profile structures for future multi-monitor profiles
-- (e.g. single-display laptop, dual-monitor desktop workstation, presentation mode).
--------------------------------------------------------------------------------

local M = {}

-- Active profile tracker (defaults to "default")
M.active_profile = "default"

-- Profile registry placeholder for multi-monitor profile expansion
M.profiles = {
    default = "default.lua",
}

return M
