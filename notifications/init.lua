--------------------------------------------------------------------------------
-- Notifications Module Loader (SwayNC Integration)
--
-- Purpose: Register layer surface rules for SwayNC notification popups,
-- control center surfaces, and load notification client helpers.
--------------------------------------------------------------------------------

local hypr_dir = os.getenv("HOME") .. "/.config/hypr"

--- Helper function to load notification sub-module files safely
-- @param file_name Name of the script file in notifications/ directory
local function load_noti_file(file_name)
    local full_path = hypr_dir .. "/notifications/" .. file_name
    local file = io.open(full_path, "r")
    if file then
        file:close()
        dofile(full_path)
    end
end

-- Layer surface rules for SwayNC notification daemon
if hl and hl.layer_rule then
    -- Apply blur effect behind SwayNC Control Center panel
    hl.layer_rule({
        name = "swaync-control-center-blur",
        match = { namespace = "^swaync-control-center$" },
        blur = true,

    })

    -- Apply blur effect behind SwayNC Notification Popups
    hl.layer_rule({
        name = "swaync-notification-window-blur",
        match = { namespace = "^swaync-notification-window$" },
        blur = true,

    })
end

-- Load client IPC utilities
load_noti_file("client.lua")

-- TODO: Add custom notification sound playback triggers or action hooks
