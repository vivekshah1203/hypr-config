--------------------------------------------------------------------------------
-- Power Actions & Security IPC Helper
--
-- Purpose: Expose Lua helper functions for triggering screen lock (hyprlock),
-- DPMS display toggles, and system suspend actions.
--------------------------------------------------------------------------------

local M = {}

--- Trigger Hyprlock Screen Locker
function M.lock()
    if hl and hl.exec_cmd then
        hl.exec_cmd("hyprlock")
    end
end

--- Trigger System Suspend
function M.suspend()
    if hl and hl.exec_cmd then
        hl.exec_cmd("systemctl suspend")
    end
end

--- Turn Off Displays via DPMS
function M.dpms_off()
    if hl and hl.exec_cmd then
        hl.exec_cmd("hyprctl dispatch dpms off")
    end
end

--- Turn On Displays via DPMS
function M.dpms_on()
    if hl and hl.exec_cmd then
        hl.exec_cmd("hyprctl dispatch dpms on")
    end
end

-- TODO: Add power profile switching helpers (performance, balanced, power-saver)

return M
