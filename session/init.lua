--------------------------------------------------------------------------------
-- Session Lifecycle Module Loader
--
-- Purpose: Manage session environment initialization, desktop portal sync,
-- and background daemon autostart processes in a deterministic sequence.
--------------------------------------------------------------------------------

local hypr_dir = os.getenv("HOME") .. "/.config/hypr"

--- Helper function to safely evaluate and load sub-module files
-- @param file_name Name of the script file in session/ directory
local function load_sess_file(file_name)
    local full_path = hypr_dir .. "/session/" .. file_name
    local file = io.open(full_path, "r")
    if file then
        file:close()
        dofile(full_path)
    end
end

-- 1. Export session environment to D-Bus and systemd user session scope
load_sess_file("portal.lua")

-- 2. Autostart fixed desktop stack daemons
load_sess_file("autostart.lua")

-- TODO: Add future session hooks (e.g. systemd target notify, session lock on boot)
