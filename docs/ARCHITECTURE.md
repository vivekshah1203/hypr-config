# Lean Refactored Architecture & Project Structure

## Overview

This document defines the refactored, lean architectural specification for the modular Hyprland desktop environment using Hyprland's native Lua configuration format.

The architecture strictly adheres to single-responsibility design principles:
- **One responsibility per module**
- **Zero code duplication** (external tools with native `~/.config/` locations are integrated via hooks, not duplicated)
- **Lean structure**: Only modules directly belonging to Hyprland's compositor lifecycle exist.
- **Easy debugging & isolation**
- **Documentation-driven design**

---

# Refactored Directory Layout

```
~/.config/hypr/
├── hyprland.lua               # Root Lua entrypoint / orchestrator
├── hyprlock.conf              # Native Hyprlock screen lock configuration
├── hyprpaper.conf             # Native Hyprpaper wallpaper daemon configuration
├── hypridle.conf              # Native Hypridle idle manager configuration
│
├── config/                    # Core compositor global configuration sub-domains
│   ├── env/                   # Environment variables (XDG, Wayland, Qt/GTK, scaling)
│   ├── appearance/            # Decorative properties (gaps, borders, blur, animations, rounding)
│   └── variables/             # Core Lua global variables, constants, and default application handles
│
├── monitors/                  # Display layout, resolution, refresh rate, and scaling configurations
├── input/                     # Keyboard layout, mouse sensitivity, touchpad gestures, and device rules
├── windows/                   # Window rules, layer rules, and layout engine settings (dwindle/master)
├── workspaces/                # Workspace rules, persistent workspace assignments, and special workspaces
├── keybinds/                  # Keyboard shortcuts, mouse bindings, media keys, and submaps
├── session/                   # Autostart process commands, systemd hooks, and session lifecycle
├── applications/              # Application-specific rule profiles (Kitty, Firefox, Thunar, Spotify)
├── wallpaper/                 # Hyprpaper wallpaper switcher scripts & asset loading hooks
├── notifications/             # SwayNC integration helpers and launcher action triggers
├── power/                     # Hypridle/Hyprlock power lifecycle scripts & trigger hooks
│
├── scripts/                   # Desktop automation helper scripts and shell utilities
├── assets/                    # Static resources (wallpapers, icons, custom fonts)
│   ├── wallpapers/
│   ├── icons/
│   └── fonts/
│
└── docs/                      # Architectural specs, module registries, decision logs, troubleshooting
    ├── README.md
    ├── ARCHITECTURE.md
    ├── MODULES.md
    ├── PACKAGES.md
    ├── DECISIONS.md
    ├── ROADMAP.md
    ├── STYLE_GUIDE.md
    └── TROUBLESHOOTING.md
```

---

# Architectural Integration Rationale

1. **No External Config Duplication**: `AGS` (`~/.config/ags`), `Rofi` (`~/.config/rofi`), and `SDDM` (`/etc/sddm.conf`) maintain their native configuration paths. Hyprland manages only their invocation (`session/`), shortcuts (`keybinds/`), and helper scripts (`scripts/`).
2. **No Unnecessary Subsystem Modules**: System services (`PipeWire`, `WirePlumber`, `NetworkManager`, `BlueZ`, `Blueman`) operate natively or via standard CLI applets (`nm-applet`, `blueman-applet`). Dedicated directories (`audio/`, `network/`, `bluetooth/`) are omitted until custom Hyprland-specific scripts require them.
