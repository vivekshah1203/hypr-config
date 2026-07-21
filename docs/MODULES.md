# Refactored Module Architectural Specifications

This document defines the lean, refactored configuration modules for the modular Hyprland desktop ecosystem.

---

## 1. Directory Layout

```
~/.config/hypr/
├── hyprland.lua
├── hyprlock.conf
├── hyprpaper.conf
├── hypridle.conf
├── config/
│   ├── env/
│   ├── appearance/
│   └── variables/
├── monitors/
├── input/
├── windows/
├── workspaces/
├── keybinds/
├── session/
├── applications/
├── wallpaper/
├── notifications/
├── power/
├── scripts/
├── assets/
│   ├── wallpapers/
│   ├── icons/
│   └── fonts/
└── docs/
```

---

## 2. Rationale for Removed Directories

* **`ags/`**: **AGS** has its own native user directory (`~/.config/ags`). Duplicating AGS TypeScript/JavaScript files inside `~/.config/hypr/` violates single responsibility and creates config drift. Hyprland launches AGS via `session/` and binds toggle keys in `keybinds/`.
* **`rofi/`**: **Rofi** uses its native user directory (`~/.config/rofi`) for themes (`.rasi`) and menu configs. Hyprland triggers Rofi via `keybinds/` using the `$menu` variable from `config/variables/`.
* **`sddm/`**: **SDDM** is a system-wide display manager configured at `/etc/sddm.conf` or `/usr/share/sddm/themes/`. It is not a user-space Hyprland sub-module.
* **`audio/`**: **PipeWire** and **WirePlumber** manage system audio natively. Hyprland controls volume directly using standard CLI commands (`wpctl`, `pamixer`, `playerctl`) inside `keybinds/` or `scripts/`. A dedicated module is unnecessary.
* **`network/`**: **NetworkManager** manages networking natively via `nm-applet`. Hyprland launches `nm-applet` via `session/` without requiring a dedicated config directory.
* **`bluetooth/`**: **BlueZ** and **Blueman** manage Bluetooth natively via `blueman-applet`. Hyprland launches `blueman-applet` via `session/` without requiring a dedicated config directory.

---

## 3. Remaining Modules Specification

### Core Compositor Modules

1. **`config/variables/`**: Global Lua variables, constants (`$mainMod`), and default application command handles (`$terminal`, `$menu`, `$fileManager`, `$browser`).
2. **`config/appearance/`**: General compositor layout geometry (inner/outer gaps, border width, tearing rules).
3. **`config/env/`**: Session environment variable exports (`HYPRCURSOR_SIZE`, `GDK_BACKEND`, `QT_QPA_PLATFORM`, `XDG_CURRENT_DESKTOP`).
4. **`monitors/`**: Display resolution, refresh rate, scaling, position coordinates, and output transforms.
5. **`input/`**: Keyboard layouts, key repeat rates, mouse sensitivity, touchpad natural scroll, and touch gestures.
6. **`windows/`**: Global window focus rules, focus-follow-mouse behavior, and layout engine settings (`dwindle` / `master`).
7. **`workspaces/`**: Virtual workspace allocation, smart gaps (`w[tv1]`), and special scratchpad workspace rules.
8. **`keybinds/`**: Hotkey bindings, mouse window dragging/resizing binds, media key handlers, and modal submaps.
9. **`session/`**: Session autostart process executions (`hl.on("hyprland.start", ...)`), portal initialization, and systemd user environment imports.
10. **`applications/`**: Application-specific window rules and float/tile profiles (Kitty, Firefox, Thunar, Spotify, etc.).

### Peripheral Integration Modules (Hyprland Native)

11. **`wallpaper/`**: Hyprpaper wallpaper management scripts and background switching helpers (`hyprpaper.conf` resides natively at root).
12. **`notifications/`**: SwayNC launcher integration helpers and client notification triggers.
13. **`power/`**: Power management helper scripts, idle dimming triggers, and lock screen execution hooks (`hypridle.conf` and `hyprlock.conf` reside natively at root).

### Infrastructure Modules

14. **`scripts/`**: Executable helper scripts and automation utilities called by keybinds or daemons.
15. **`assets/`**: Static graphics, wallpapers, icons, and custom fonts.
16. **`docs/`**: Comprehensive project documentation, architectural decision logs, and troubleshooting guides.
