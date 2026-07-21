--------------------------------------------------------------------------------
-- Environment Variables Loader
--
-- Responsibility: System-wide environment variable exports for Wayland, GTK,
-- Qt, cursor sizes, and XDG session specifications.
--------------------------------------------------------------------------------

local hypr_dir = os.getenv("HOME") .. "/.config/hypr"

local function load_env_file(file_name)
    local full_path = hypr_dir .. "/config/env/" .. file_name
    local file = io.open(full_path, "r")
    if file then
        file:close()
        dofile(full_path)
    end
end

load_env_file("wayland.lua")
