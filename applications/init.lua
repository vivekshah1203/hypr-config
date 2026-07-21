--------------------------------------------------------------------------------
-- Application Rules Module Loader
--
-- Purpose: Load isolated, application-specific window matching rules.
-- Each installed application rule profile is maintained in its own file.
--------------------------------------------------------------------------------

local hypr_dir = os.getenv("HOME") .. "/.config/hypr"

--- Safe loader function for application rule profiles
-- @param file_name Name of application rule file in applications/ directory
local function load_app_rule(file_name)
    local full_path = hypr_dir .. "/applications/" .. file_name
    local file = io.open(full_path, "r")
    if file then
        file:close()
        dofile(full_path)
    end
end

-- Load installed application profiles
load_app_rule("kitty.lua")
load_app_rule("thunar.lua")
load_app_rule("firefox.lua")
load_app_rule("spotify.lua")

-- TODO: Add additional application rule profiles as new software is installed
