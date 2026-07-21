--------------------------------------------------------------------------------
-- System & Utility Keybindings
--
-- Responsibility: Screenshot shortcuts (grim + slurp + wl-copy), configuration reload,
-- screen locking (Hyprlock), and session power menu triggers.
--------------------------------------------------------------------------------

local mod = mainMod or "SUPER"

--------------------------------------------------------------------------------
-- Screenshot Capturing (grim + slurp + wl-copy)
--------------------------------------------------------------------------------

-- Full Screen Screenshot to Clipboard (Print / SUPER + Print)
hl.bind("Print",       hl.dsp.exec_cmd([[grim - | wl-copy]]))
hl.bind(mod .. " + Print", hl.dsp.exec_cmd([[grim - | wl-copy]]))

-- Interactive Region Screenshot to Clipboard (SUPER + SHIFT + A / SHIFT + Print)
hl.bind(mod .. " + SHIFT + A", hl.dsp.exec_cmd([[grim -g "$(slurp)" - | wl-copy]]))
hl.bind("SHIFT + Print",       hl.dsp.exec_cmd([[grim -g "$(slurp)" - | wl-copy]]))

--------------------------------------------------------------------------------
-- Compositor Reload (SUPER + SHIFT + R)
--------------------------------------------------------------------------------

hl.bind(mod .. " + SHIFT + R", hl.dsp.exec_cmd("hyprctl reload"))

--------------------------------------------------------------------------------
-- Lock Screen (SUPER + L)
--------------------------------------------------------------------------------

hl.bind(mod .. " + L", hl.dsp.exec_cmd(lockScreen or "hyprlock"))

--------------------------------------------------------------------------------
-- Power Menu (SUPER + SHIFT + E)
--------------------------------------------------------------------------------

-- Executes session logout / power menu handle from config/variables/defaults.lua
hl.bind(mod .. " + SHIFT + E", hl.dsp.exec_cmd(powerMenu or "command -v hyprshutdown >/dev/null 2>&1 && hyprshutdown || hyprctl dispatch 'hl.dsp.exit()'"))
