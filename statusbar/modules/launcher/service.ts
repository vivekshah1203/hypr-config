import { execAsync } from "ags/process"

import { launcherConfig } from "./config"

export async function launchRofi(): Promise<void> {
    try {
        await execAsync(launcherConfig.command)
    } catch (error) {
        console.error("Failed to launch Rofi:", error)
    }
}
