--------------------------------------------------------------------------------
-- Persistent Workspaces Pre-allocation
--
-- Responsibility: Mark workspaces 1 through 10 as persistent across session state
-- updates, ensuring status bars (AGS) render workspace buttons reliably.
--------------------------------------------------------------------------------

for i = 1, 10 do
    hl.workspace_rule({
        workspace  = tostring(i),
        persistent = true,
    })
end
