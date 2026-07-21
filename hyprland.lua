--------------------------------------------------------------------------------
-- Hyprland Lua Configuration Root Entrypoint & Orchestrator
--
-- Philosophy:
-- - One responsibility per module
-- - Deterministic loading sequence
-- - Safe module resolution (no hard crashes on un-implemented modules)
--------------------------------------------------------------------------------

local hypr_dir = os.getenv("HOME") .. "/.config/hypr"

--- Safe module loader utility
-- @param rel_path Relative path to Lua module from ~/.config/hypr/
local function load_module(rel_path)
    local full_path = hypr_dir .. "/" .. rel_path
    local file = io.open(full_path, "r")
    if file then
        file:close()
        dofile(full_path)
    end
end

--------------------------------------------------------------------------------
-- Module Loading Order
--------------------------------------------------------------------------------

-- 1. Core Variables (Constants & Application Handles)
load_module("config/variables/init.lua")

-- 2. Environment Variables (Wayland, GTK/Qt, XDG)
load_module("config/env/init.lua")

-- 3. Appearance & Animations (Gaps, Borders, Colors, Curves)
load_module("config/appearance/init.lua")

-- 4. Display Outputs (Monitors & Scaling)
load_module("monitors/init.lua")

-- 5. Input Devices (Keyboard, Mouse, Touchpad, Gestures)
load_module("input/init.lua")

-- 6. Window Management & Tiling Engines (Focus, Dwindle, Master, Rules)
load_module("windows/init.lua")

-- 7. Workspace Management (Workspace Rules, Scratchpads)
load_module("workspaces/init.lua")

-- 8. Application Profiles (App-Specific Window Rules)
load_module("applications/init.lua")

-- 9. Keybindings (Hotkeys, Mouse Binds, Submaps)
load_module("keybinds/init.lua")

-- 10. Session Lifecycle & Autostart Processes
load_module("session/init.lua")

-- 11. Peripheral Integration & Helpers
load_module("wallpaper/init.lua")
load_module("notifications/init.lua")
load_module("power/init.lua")
