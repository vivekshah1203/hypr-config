--------------------------------------------------------------------------------
-- Monitors Module Loader
--
-- Responsibility: Load display layout and hardware monitor parameters.
-- Future Expansion: Multi-monitor profile switching (docked, gaming, single).
--------------------------------------------------------------------------------

local hypr_dir = os.getenv("HOME") .. "/.config/hypr"

--- Helper to load monitor profile sub-files
local function load_monitor_file(file_name)
    local full_path = hypr_dir .. "/monitors/" .. file_name
    local file = io.open(full_path, "r")
    if file then
        file:close()
        dofile(full_path)
    end
end

-- Load profile management & active monitor profile
load_monitor_file("profiles.lua")
load_monitor_file("default.lua")
