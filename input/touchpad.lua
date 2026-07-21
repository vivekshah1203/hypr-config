--------------------------------------------------------------------------------
-- Touchpad Device Configuration
--
-- Responsibility: Configure laptop touchpad natural scrolling, tap-to-click,
-- disable while typing, clickfinger behavior, and drag lock.
--------------------------------------------------------------------------------

hl.config({
    input = {
        touchpad = {
            natural_scroll       = false,  -- Reverse scroll direction (Mac-like smooth scrolling)
            tap_to_click         = true,  -- Tap touchpad surface to trigger left-click
            disable_while_typing = true,  -- Prevent accidental cursor jumps while typing
            clickfinger_behavior = true,  -- 2-finger tap = right click, 3-finger tap = middle click
            drag_lock            = true,  -- Maintain drag state briefly after lifting finger
            scroll_factor        = 1.0,   -- Touchpad scroll speed multiplier
        },
    },
})
