--------------------------------------------------------------------------------
-- Wallpaper Module Loader (Hyprpaper Integration)
--
-- Purpose: Expose helper scripts and Hyprland IPC hooks for dynamic
-- wallpaper management using Hyprpaper.
--------------------------------------------------------------------------------

local hypr_dir = os.getenv("HOME") .. "/.config/hypr"

--- Helper function to safely load wallpaper module components
-- @param file_name Name of the script file in wallpaper/ directory
local function load_wall_file(file_name)
    local full_path = hypr_dir .. "/wallpaper/" .. file_name
    local file = io.open(full_path, "r")
    if file then
        file:close()
        dofile(full_path)
    end
end

-- Load IPC helper functions for wallpaper switching
load_wall_file("switcher.lua")

-- TODO: Add event listener for dynamic display connection/disconnection wallpaper re-binding
