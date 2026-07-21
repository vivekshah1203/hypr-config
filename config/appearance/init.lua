--------------------------------------------------------------------------------
-- Appearance Sub-Domain Loader
--
-- Responsibility: Load layout geometry, window decorations, blur, shadows,
-- active/inactive borders, and motion animations.
--------------------------------------------------------------------------------

local hypr_dir = os.getenv("HOME") .. "/.config/hypr"

local function load_app_file(file_name)
    local full_path = hypr_dir .. "/config/appearance/" .. file_name
    local file = io.open(full_path, "r")
    if file then
        file:close()
        dofile(full_path)
    end
end

load_app_file("general.lua")
load_app_file("decoration.lua")
load_app_file("animations.lua")
