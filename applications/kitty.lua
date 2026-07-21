--------------------------------------------------------------------------------
-- Kitty Terminal Application Rules
--
-- Purpose: Rule profile for Kitty terminal emulator instances.
--------------------------------------------------------------------------------

-- Kitty Rule: Floating profile for utility terminal dialogs
hl.window_rule({
    name = "kitty-floating-dialogs",
    match = {
        class = "^(kitty)$",
        title = ".*(dialog|floating).*",
    },
    float = true,
})

-- TODO: Add custom opacity overrides or initial dimensions for Kitty scratchpads
