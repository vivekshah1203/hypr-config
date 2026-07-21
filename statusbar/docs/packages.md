# System Packages & Dependencies

This document outlines the dependencies, system packages, and development tools required to build, test, and run the status bar on Arch Linux.

---

## 1. Development Tools

These are npm-managed development dependencies:
* **TypeScript**: Type checking and compilation (`"typescript": "^5.5.4"`).
* **ags check utility**: `tsc --noEmit` used by `make check`.

---

## 2. Desktop Environment Daemons (Runtime)

The status bar modules connect directly to Linux system services via GObject/DBus. Ensure the following daemons are installed and running:

| Module | System Package / Daemon | Purpose |
| --- | --- | --- |
| **Volume** | `wireplumber` | Audio management service |
| **Network** | `networkmanager` | Network interface controller |
| **Bluetooth** | `bluez` & `bluez-utils` | Bluetooth controller daemon |
| **Battery** | `upower` | Power management statistics |
| **Battery** | `tuned` | Dynamic power profiling profiles |
| **Launcher** | `rofi` | Application launcher selector |

---

## 3. Astal GIR Libraries

Astal imports GI repositories at runtime. The status bar depends on:
* `gi://AstalHyprland` (Hyprland integration)
* `gi://AstalNetwork` (NetworkManager bindings)
* `gi://AstalBluetooth` (BlueZ Bluetooth bindings)
* `gi://AstalBattery` (UPower battery bindings)
* `gi://AstalWp` (Wireplumber audio bindings)
