--------------------------------------------------------------------------------
-- Spotify Music Player Application Rules
--
-- Purpose: Rule profile for Spotify music player client.
--------------------------------------------------------------------------------

-- Spotify Rule: Assign Spotify window to dedicated Workspace 9
hl.window_rule({
    name = "spotify-workspace-assignment",
    match = {
        class = "^(spotify|Spotify)$",
    },
    workspace = 9,
})

-- TODO: Add floating rules for Spotify dialogs or mini-player controls
