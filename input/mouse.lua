--------------------------------------------------------------------------------
-- Mouse Pointer Configuration
--
-- Responsibility: Configure pointer sensitivity, focus follow behavior, and acceleration profile.
--------------------------------------------------------------------------------

hl.config({
    input = {
        follow_mouse  = 1,      -- Window focus follows cursor movement
        sensitivity   = 0,      -- Range: -1.0 to 1.0 (0 = no sensitivity modification)
        accel_profile = "flat", -- Flat acceleration profile for consistent pointer tracking
    },
})
