--------------------------------------------------------------------------------
-- Application Launcher Keybindings
--
-- Responsibility: Map modifier shortcuts to launch default system applications
-- (Terminal, File Manager, Rofi Launcher, Web Browser).
--------------------------------------------------------------------------------

local mod = mainMod or "SUPER"

-- SUPER + Q → Launch Terminal (default: kitty)
hl.bind(mod .. " + Q", hl.dsp.exec_cmd(terminal or "kitty"))

-- SUPER + E → Launch File Manager (default: thunar)
hl.bind(mod .. " + E", hl.dsp.exec_cmd(fileManager or "thunar"))

-- SUPER + R → Launch Application Launcher (default: rofi drun)
hl.bind(mod .. " + R", hl.dsp.exec_cmd(menu or "rofi -show drun"))

-- SUPER + B → Launch Web Browser (default: firefox)
hl.bind(mod .. " + B", hl.dsp.exec_cmd(browser or "firefox"))
