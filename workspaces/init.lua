--------------------------------------------------------------------------------
-- Workspaces Module Loader
--
-- Responsibility: Orchestrate workspace behavior, smart gaps rules, persistent
-- workspace allocations, and special scratchpad workspace rules.
--------------------------------------------------------------------------------

local hypr_dir = os.getenv("HOME") .. "/.config/hypr"

local function load_ws_file(file_name)
    local full_path = hypr_dir .. "/workspaces/" .. file_name
    local file = io.open(full_path, "r")
    if file then
        file:close()
        dofile(full_path)
    end
end

load_ws_file("rules.lua")
load_ws_file("persistent.lua")
load_ws_file("special.lua")
