--------------------------------------------------------------------------------
-- Workspace & Focus Navigation Keybindings
--
-- Responsibility: Focus movement across windows, moving windows in directions,
-- switching workspaces 1-10, moving windows to workspaces 1-10, and scratchpads.
--------------------------------------------------------------------------------

local mod = mainMod or "SUPER"

--------------------------------------------------------------------------------
-- Window Focus Navigation (Arrow Keys)
-- Rationale: Arrow keys provide a universal directional layout across all physical
-- keyboard arrangements (ANSI, ISO, Dvorak, Colemak) without keymap conflicts.
--------------------------------------------------------------------------------

hl.bind(mod .. " + left",  hl.dsp.focus({ direction = "left" }))
hl.bind(mod .. " + right", hl.dsp.focus({ direction = "right" }))
hl.bind(mod .. " + up",    hl.dsp.focus({ direction = "up" }))
hl.bind(mod .. " + down",  hl.dsp.focus({ direction = "down" }))

--------------------------------------------------------------------------------
-- Directional Window Movement (SUPER + SHIFT + Arrow Keys)
-- Move active tiled/floating window in the specified direction.
--------------------------------------------------------------------------------

hl.bind(mod .. " + SHIFT + left",  hl.dsp.window.move({ direction = "left" }))
hl.bind(mod .. " + SHIFT + right", hl.dsp.window.move({ direction = "right" }))
hl.bind(mod .. " + SHIFT + up",    hl.dsp.window.move({ direction = "up" }))
hl.bind(mod .. " + SHIFT + down",  hl.dsp.window.move({ direction = "down" }))

--------------------------------------------------------------------------------
-- Workspace Navigation (SUPER + 1..0) & Window Movement (SUPER + SHIFT + 1..0)
--------------------------------------------------------------------------------

for i = 1, 10 do
    local key = i % 10 -- Key '0' maps to Workspace 10
    -- SUPER + 1..0 → Switch to workspace 1–10
    hl.bind(mod .. " + " .. key,         hl.dsp.focus({ workspace = i }))
    -- SUPER + SHIFT + 1..0 → Move active window to workspace 1–10
    hl.bind(mod .. " + SHIFT + " .. key, hl.dsp.window.move({ workspace = i }))
end

--------------------------------------------------------------------------------
-- Mouse Scroll Workspace Navigation
--------------------------------------------------------------------------------

hl.bind(mod .. " + mouse_down", hl.dsp.focus({ workspace = "e+1" }))
hl.bind(mod .. " + mouse_up",   hl.dsp.focus({ workspace = "e-1" }))

--------------------------------------------------------------------------------
-- Special Workspace (Scratchpad) Toggles
--------------------------------------------------------------------------------

hl.bind(mod .. " + S",         hl.dsp.workspace.toggle_special("magic"))
hl.bind(mod .. " + SHIFT + S", hl.dsp.window.move({ workspace = "special:magic" }))
