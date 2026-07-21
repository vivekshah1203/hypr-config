--------------------------------------------------------------------------------
-- Input Module Loader
--
-- Responsibility: Orchestrate keyboard repeat rates/layouts, mouse pointer sensitivity,
-- laptop touchpad behaviors, and multi-finger touch gestures.
--------------------------------------------------------------------------------

local hypr_dir = os.getenv("HOME") .. "/.config/hypr"

local function load_input_file(file_name)
    local full_path = hypr_dir .. "/input/" .. file_name
    local file = io.open(full_path, "r")
    if file then
        file:close()
        dofile(full_path)
    end
end

load_input_file("keyboard.lua")
load_input_file("mouse.lua")
load_input_file("touchpad.lua")
load_input_file("gestures.lua")
