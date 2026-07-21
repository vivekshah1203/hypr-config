--------------------------------------------------------------------------------
-- Keyboard Device Configuration
--
-- Responsibility: Configure keyboard layout, repeat rate, repeat delay, and XKB options.
--------------------------------------------------------------------------------

hl.config({
    input = {
        kb_layout    = "us",
        kb_variant   = "",
        kb_model     = "",
        kb_options   = "caps:escape", -- Remap CapsLock to Escape for Vim/terminal ergonomics
        kb_rules     = "",

        repeat_rate  = 25,            -- Repeat rate in characters per second
        repeat_delay = 600,           -- Delay in milliseconds before repeat starts
    },
})
