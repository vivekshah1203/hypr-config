import { Gtk } from "ags/gtk4"
import { createBinding } from "ags"
import { hyprland } from "./service"
import { activeWindowConfig } from "./config"
import { Gdk } from "ags/gtk4"

function getIconName(clientClass: string | null, initialClass: string | null): string {
    const defaultIcon = "application-x-executable"
    const cls = clientClass || initialClass
    if (!cls) return defaultIcon

    const display = Gdk.Display.get_default()
    if (!display) return defaultIcon

    const iconTheme = Gtk.IconTheme.get_for_display(display)
    
    const candidates = [
        cls,
        cls.toLowerCase(),
        cls.split('.').pop(),
        cls.split('.').pop()?.toLowerCase(),
    ].filter((c): c is string => !!c)

    for (const name of candidates) {
        if (iconTheme.has_icon(name)) {
            return name
        }
    }

    return defaultIcon
}

function getAppName(clientClass: string | null, initialClass: string | null): string {
    const cls = (clientClass || initialClass || "").toLowerCase()
    if (!cls) return activeWindowConfig.placeholder

    const mappings: Record<string, string> = {
        "firefox": "Firefox",
        "code": "VS Code",
        "code-oss": "VS Code",
        "vscode": "VS Code",
        "kitty": "Terminal",
        "alacritty": "Terminal",
        "foot": "Terminal",
        "wezterm": "Terminal",
        "org.gnome.console": "Terminal",
        "gnome-terminal": "Terminal",
        "org.gnome.nautilus": "Files",
        "nautilus": "Files",
        "thunar": "Files",
        "pcmanfm": "Files",
        "dolphin": "Files",
        "spotify": "Spotify",
        "google-chrome": "Google Chrome",
        "chromium": "Chromium",
        "obsidian": "Obsidian",
        "discord": "Discord",
        "slack": "Slack",
        "steam": "Steam",
        "gimp": "GIMP",
        "vlc": "VLC",
    }

    if (mappings[cls]) {
        return mappings[cls]
    }

    const parts = cls.split('.')
    const lastPart = parts[parts.length - 1]
    if (mappings[lastPart]) {
        return mappings[lastPart]
    }

    return lastPart.charAt(0).toUpperCase() + lastPart.slice(1)
}

function truncate(str: string, max: number): string {
    if (str.length <= max) return str
    return str.slice(0, max - 3) + "..."
}

export default function ActiveWindowWidget() {
    const focused = createBinding(hyprland, "focusedClient")

    const iconBinding = focused.as(client => {
        if (!client) return "user-desktop"
        return getIconName(client["class"], client.initialClass)
    })

    const nameBinding = focused.as(client => {
        if (!client) return activeWindowConfig.placeholder
        const name = getAppName(client["class"], client.initialClass)
        return truncate(name, activeWindowConfig.maxLength)
    })

    return (
        <box 
            cssClasses={["active-window"]}
            spacing={8}
            valign={Gtk.Align.CENTER}
        >
            <image iconName={iconBinding} cssClasses={["status-icon"]} />
            <label label={nameBinding} cssClasses={["active-window-label"]} />
        </box>
    )
}
