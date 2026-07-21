--------------------------------------------------------------------------------
-- Firefox Web Browser Application Rules
--
-- Purpose: Rule profile for Firefox (Picture-in-Picture floating/pinning,
-- file chooser dialogs, and extension popups).
--------------------------------------------------------------------------------

-- Firefox Rule: Float and pin Picture-in-Picture video windows across workspaces
hl.window_rule({
    name = "firefox-pip",
    match = {
        class = "^(firefox)$",
        title = "^(Picture-in-Picture)$",
    },
    float = true,
    pin = true,
})

-- Firefox Rule: Float file chooser dialogs
hl.window_rule({
    name = "firefox-file-picker",
    match = {
        class = "^(firefox)$",
        title = ".*(Open File|Save As|Select a File).*",
    },
    float = true,
})

-- TODO: Add workspace binding for primary browser instance if desired
