--------------------------------------------------------------------------------
-- SwayNC Client IPC Helper
--
-- Purpose: Expose Lua helper functions for toggling SwayNC control center
-- and Do-Not-Disturb mode via swaync-client.
--------------------------------------------------------------------------------

local M = {}

--- Toggle SwayNC Control Center UI Panel
function M.toggle_control_center()
    if hl and hl.exec_cmd then
        hl.exec_cmd("swaync-client -t -sw")
    end
end

--- Toggle SwayNC Do-Not-Disturb Mode
function M.toggle_dnd()
    if hl and hl.exec_cmd then
        hl.exec_cmd("swaync-client -d -sw")
    end
end

--- Reload SwayNC Daemon Configuration and Stylesheet
function M.reload()
    if hl and hl.exec_cmd then
        hl.exec_cmd("swaync-client -R && swaync-client -rs")
    end
end

-- TODO: Add notification history query and clear functions

return M
