--------------------------------------------------------------------------------
-- Keybindings Module Loader
--
-- Responsibility: Orchestrate application launchers, window focus and movement,
-- workspace navigation, window management, media/brightness keys, and system shortcuts.
--------------------------------------------------------------------------------

local hypr_dir = os.getenv("HOME") .. "/.config/hypr"

local function load_key_file(file_name)
    local full_path = hypr_dir .. "/keybinds/" .. file_name
    local file = io.open(full_path, "r")
    if file then
        file:close()
        dofile(full_path)
    end
end

load_key_file("apps.lua")
load_key_file("navigation.lua")
load_key_file("window_mgmt.lua")
load_key_file("media.lua")
load_key_file("system.lua")
