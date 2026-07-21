--------------------------------------------------------------------------------
-- Desktop Portal & Systemd Environment Sync
--
-- Purpose: Export session environment variables to D-Bus and systemd user
-- session scope to ensure xdg-desktop-portal-hyprland operates properly.
--------------------------------------------------------------------------------

hl.on("hyprland.start", function()
    -- Sync environment variables to D-Bus activation environment
    hl.exec_cmd("dbus-update-activation-environment --systemd WAYLAND_DISPLAY XDG_CURRENT_DESKTOP HYPRLAND_INSTANCE_SIGNATURE &")

    -- Import environment variables into systemd user manager instance
    hl.exec_cmd("systemctl --user import-environment WAYLAND_DISPLAY XDG_CURRENT_DESKTOP HYPRLAND_INSTANCE_SIGNATURE &")
end)

-- TODO: Add portal restart trigger if portal services fail to bind on login
