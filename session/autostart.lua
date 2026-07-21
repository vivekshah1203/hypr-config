--------------------------------------------------------------------------------
-- Desktop Stack Daemons Autostart
--
-- Purpose: Launch fixed desktop stack background services upon compositor startup.
-- Fixed Autostart Stack: Hyprpaper, SwayNC, AGS Status Bar, Hypridle.
-- Duplicate Prevention: Process checks (pgrep) ensure services run only once.
--------------------------------------------------------------------------------

hl.on("hyprland.start", function()
    -- 1. Wallpaper Daemon (Hyprpaper)
    hl.exec_cmd("pgrep -x hyprpaper >/dev/null || hyprpaper &")

    -- 2. Notification Center Daemon (SwayNC)
    hl.exec_cmd("pgrep -x swaync >/dev/null || swaync &")

    -- 3. Status Bar & Shell Widgets Daemon (AGS)

    -- 4. Idle & Power Manager Daemon (Hypridle)
    hl.exec_cmd("pgrep -x hypridle >/dev/null || hypridle &")
end)

-- TODO: Add support for user-defined startup scripts or tray applet toggles
