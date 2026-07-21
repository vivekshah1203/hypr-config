--------------------------------------------------------------------------------
-- Default Variables & Application Command Handles
--
-- Responsibility: Reusable modifier key aliases and default applications.
--------------------------------------------------------------------------------

-- Primary Modifier Key
mainMod = "SUPER"

-- Default Applications
terminal = "kitty"
fileManager = "thunar"
menu = "rofi -show drun"
browser = "MOZ_ENABLE_WAYLAND=1 firefox"

-- Helper Command Strings
lockScreen = "hyprlock"
powerMenu = "command -v hyprshutdown >/dev/null 2>&1 && hyprshutdown || hyprctl dispatch 'hl.dsp.exit()'"
