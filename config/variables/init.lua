--------------------------------------------------------------------------------
-- Core Variables Loader
--
-- Responsibility: Centralize reusable variables, modifier key definitions,
-- and default application command strings across the compositor.
--------------------------------------------------------------------------------

local hypr_dir = os.getenv("HOME") .. "/.config/hypr"

local function load_var_file(file_name)
    local full_path = hypr_dir .. "/config/variables/" .. file_name
    local file = io.open(full_path, "r")
    if file then
        file:close()
        dofile(full_path)
    end
end

load_var_file("defaults.lua")
