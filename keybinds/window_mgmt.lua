--------------------------------------------------------------------------------
-- Window Management & Mouse Keybindings
--
-- Responsibility: Window lifecycle operations (close, fullscreen, float, pseudo,
-- split direction toggle) and interactive mouse dragging/resizing.
--------------------------------------------------------------------------------

local mod = mainMod or "SUPER"

-- SUPER + C → Close active window
hl.bind(mod .. " + C", hl.dsp.window.close())

-- SUPER + F → Toggle fullscreen state
hl.bind(mod .. " + F", hl.dsp.window.fullscreen())

-- SUPER + V → Toggle floating window state
hl.bind(mod .. " + V", hl.dsp.window.float({ action = "toggle" }))

-- SUPER + P → Toggle pseudotiling state
hl.bind(mod .. " + P", hl.dsp.window.pseudo())

-- SUPER + J → Toggle layout split orientation (Dwindle layout)
hl.bind(mod .. " + J", hl.dsp.layout("togglesplit"))

-- SUPER + Left Mouse Drag → Interactive window movement
hl.bind(mod .. " + mouse:272", hl.dsp.window.drag(),   { mouse = true })

-- SUPER + Right Mouse Drag → Interactive window resizing
hl.bind(mod .. " + mouse:273", hl.dsp.window.resize(), { mouse = true })
