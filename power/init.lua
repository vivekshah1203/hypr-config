--------------------------------------------------------------------------------
-- Power & Security Module Loader
--
-- Purpose: Manage idle handling (Hypridle), screen locking (Hyprlock),
-- screen dimming, and system suspend/resume lifecycle triggers.
--------------------------------------------------------------------------------

local hypr_dir = os.getenv("HOME") .. "/.config/hypr"

--- Helper function to safely load power module components
-- @param file_name Name of the script file in power/ directory
local function load_pow_file(file_name)
    local full_path = hypr_dir .. "/power/" .. file_name
    local file = io.open(full_path, "r")
    if file then
        file:close()
        dofile(full_path)
    end
end

-- Load power actions IPC helpers
load_pow_file("actions.lua")

-- TODO: Add integration with power-profiles-daemon or TLP power profiles
