# Hyprland Configuration

A modular, maintainable, and reusable Hyprland desktop configuration for Arch Linux.

---

## Project Goals

This project is designed around the following principles:

- Modular configuration
- Easy maintenance
- Reusable components
- Clear project documentation
- Simple debugging
- Incremental development

Every subsystem is developed independently and can be modified without affecting unrelated components.

---

## Desktop Stack

| Component | Software |
|-----------|----------|
| Display Manager | SDDM |
| Compositor | Hyprland |
| Status Bar | AGS |
| Launcher | Rofi |
| Notifications | SwayNC |
| Wallpaper | Hyprpaper |
| Lock Screen | Hyprlock |
| Idle Manager | Hypridle |
| Audio | PipeWire + WirePlumber |
| Network | NetworkManager |
| Bluetooth | BlueZ + Blueman |

---

## Development Principles

- Modular first
- One component per responsibility
- Configuration separated by feature
- Appearance separated from behavior
- Documentation before implementation
- Test every module before moving forward

---

## Project Structure

```
~/.config/hypr/

├── hyprland.lua
├── config/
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
└── docs/
```

---

## Documentation

Documentation is stored in:

```
~/.config/hypr/docs/
```

Current documentation:

- README.md
- ARCHITECTURE.md
- PACKAGES.md
- MODULES.md

---

## Project Status

Current Phase:

```
Phase 1
Documentation & Architecture
```
