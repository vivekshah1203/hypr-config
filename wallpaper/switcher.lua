--------------------------------------------------------------------------------
-- Dynamic Wallpaper Switcher IPC Helper
--
-- Purpose: Expose Lua helper functions for dynamic wallpaper preload
-- and canvas assignment via hyprctl hyprpaper IPC commands.
--------------------------------------------------------------------------------

local M = {}

--- Change active wallpaper on a given monitor output via Hyprpaper IPC
-- @param monitor Connector name (e.g. "eDP-1" or "" for default)
-- @param image_path Absolute path to target wallpaper image in assets/wallpapers/
function M.set_wallpaper(monitor, image_path)
    local cmd = string.format("hyprctl hyprpaper preload %q && hyprctl hyprpaper wallpaper %q,%q", image_path, monitor or "", image_path)
    if hl and hl.exec_cmd then
        hl.exec_cmd(cmd)
    end
end

-- TODO: Add random wallpaper picker function from assets/wallpapers/
-- TODO: Add wallpaper transition animation triggers or color scheme sync hooks

return M
