import { execAsync } from "ags/process"
import GLib from "gi://GLib"
import Hyprland from "gi://AstalHyprland"
import { powerConfig } from "./config"

export async function shutdown(): Promise<void> {
    try {
        await execAsync("systemctl poweroff")
    } catch (e) {
        console.error("Failed to shutdown:", e instanceof Error ? e.message : String(e))
    }
}

export async function lock(): Promise<void> {
    try {
        let command = powerConfig.lockCommand
        
        if (!command) {
            // Auto-detect available screen lockers
            const lockers = ["hyprlock", "swaylock", "waylock", "gtklock"]
            const detected = lockers.find(locker => GLib.find_program_in_path(locker))
            
            if (detected) {
                command = detected
            } else {
                throw new Error(
                    "No screen locker configured or detected in PATH. " +
                    "Please install a screen locker (e.g., 'hyprlock', 'swaylock', 'waylock', 'gtklock') " +
                    "or configure a custom 'lockCommand' in powerConfig (modules/power/config.ts)."
                )
            }
        } else {
            // Validate that the configured executable exists
            const execName = command.split(" ")[0]
            if (!GLib.find_program_in_path(execName)) {
                throw new Error(
                    `Configured screen locker command '${command}' (executable '${execName}') was not found in PATH.`
                )
            }
        }
        
        try {
            await execAsync(command)
        } catch (execError) {
            const errStr = execError instanceof Error ? execError.message : String(execError)
            throw new Error(
                `Locker command '${command}' failed with error: '${errStr || "process exited with non-zero code"}'. ` +
                "If it is not configured correctly, please configure a working locker command in " +
                "powerConfig (modules/power/config.ts) or install a compatible screen locker."
            )
        }
    } catch (e) {
        console.error("Failed to lock session:", e instanceof Error ? e.message : String(e))
    }
}

export async function signOut(): Promise<void> {
    try {
        const command = powerConfig.signOutCommand
        if (!command) {
            throw new Error("No sign-out command configured in powerConfig (modules/power/config.ts).")
        }
        
        if (command === "hyprland-native") {
            // In AstalHyprland, hyprland.dispatch("exit", "") can sometimes fail silently.
            // Using hyprctl dispatch exit is the robust native way for session termination.
            await execAsync("hyprctl dispatch exit")
        } else {
            const result = await execAsync(command)
            
            // hyprctl dispatch exit returns exit code 0 even if it fails due to lua plugin interception,
            // which causes execAsync to resolve successfully. We detect this by checking the output string.
            if (result && result.toLowerCase().includes("error")) {
                console.error(`Sign-out command returned 0 but output an error: ${result}`)
            }
        }
    } catch (e) {
        console.error("Failed to sign out:", e instanceof Error ? e.message : String(e))
    }
}



