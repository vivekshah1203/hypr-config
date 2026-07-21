--------------------------------------------------------------------------------
-- Tiling Layout Engine Settings (Dwindle, Master, Scrolling)
--
-- Responsibility: Configure dwindle layout split preservation, master layout status,
-- and scrolling layout defaults.
--------------------------------------------------------------------------------

-- Dwindle Layout Engine Configuration
hl.config({
    dwindle = {
        preserve_split = true,
    },
})

-- Master Layout Engine Configuration
hl.config({
    master = {
        new_status = "master",
    },
})

-- Scrolling Layout Engine Configuration
hl.config({
    scrolling = {
        fullscreen_on_one_column = true,
    },
})
