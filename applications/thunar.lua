--------------------------------------------------------------------------------
-- Thunar File Manager Application Rules
--
-- Purpose: Rule profile for Thunar file manager dialogs and file transfers.
--------------------------------------------------------------------------------

-- Thunar Rule: Float file operation progress dialogs
hl.window_rule({
    name = "thunar-file-progress",
    match = {
        class = "^(thunar)$",
        title = ".*(File Operation Progress|Confirm to replace files).*",
    },
    float = true,
})

-- Thunar Rule: Float rename and property dialogs
hl.window_rule({
    name = "thunar-properties",
    match = {
        class = "^(thunar)$",
        title = ".*(Properties|Rename).*",
    },
    float = true,
})

-- TODO: Add default floating window geometry for Thunar file dialogs
