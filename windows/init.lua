--------------------------------------------------------------------------------
-- Windows Module Loader
--
-- Responsibility: Orchestrate general window behavior, tiling layout engine parameters,
-- global window constraints, and layer surface rules.
--------------------------------------------------------------------------------

local hypr_dir = os.getenv("HOME") .. "/.config/hypr"

local function load_win_file(file_name)
    local full_path = hypr_dir .. "/windows/" .. file_name
    local file = io.open(full_path, "r")
    if file then
        file:close()
        dofile(full_path)
    end
end

load_win_file("behavior.lua")
load_win_file("layouts.lua")
load_win_file("rules.lua")
load_win_file("layer_rules.lua")
