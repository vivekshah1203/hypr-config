# Modules

This document describes the modules implemented in the AGS Status Bar for Release Candidate (RC-1).

---

## Completed Modules

### 1. Launcher (`modules/launcher`)
* **Purpose**: Spawns application launcher menu.
* **Service**: Launches `rofi -show drun` asynchronously.
* **UI**: Standardized icon button (`󰣇`) without text label. Sets `hexpand={false}`.

### 2. Workspace (`modules/workspace`)
* **Purpose**: Displays and manages Hyprland workspaces.
* **Service**: Subscribes to Hyprland's `focusedWorkspace` and `workspaces` active list.
* **UI**: Displays workspaces 1-9 as visual dot icons:
  - Active workspace: `` (filled dot)
  - Occupied workspace: `` (dot in circle)
  - Empty workspace: `` (hollow circle)
* **Controller**: Switches workspace on left-click; handles expand/collapse animations. Uses correct Hyprland `workspace` dispatcher command.

### 3. Active Window (`modules/activewindow`)
* **Purpose**: Displays the currently focused application name and icon.
* **Service**: Tracks Hyprland's `focusedClient` state.
* **UI**: Looks up matching application desktop icon using Gtk.IconTheme and translates class names (e.g. `kitty` -> `Terminal`, `code` -> `VS Code`). Natural text expansion, truncated at config's `maxLength` limit.

### 4. Volume (`modules/volume`)
* **Purpose**: Audio indicator and controller.
* **Service**: Binds to Astal's Default Speaker service.
* **UI**: Displays audio-volume symbolic icon matching level (mute/low/medium/high). Dynamic tooltip displays percentage and device name.
* **Popup**: Opens a Popover containing default device name, volume slider, mute toggle button, and "Allow Volume Above 100%" (overamplification) toggle switch.

### 5. Network (`modules/network`)
* **Purpose**: Manages wired (Ethernet) and wireless (WiFi) connections.
* **Service**: Uses AstalNetwork bindings. Binds to `primaryInterface` (tracks None / Wired / Wifi).
* **UI**: Shows active symbolic connection icon. Tooltip binds to connection name.
* **Popup**: Contains Flight Mode toggle, WiFi On/Off toggle switch, and a scrolled list of available Access Points with password prompt and connect/forget buttons.

### 6. Bluetooth (`modules/bluetooth`)
* **Purpose**: Manages Bluetooth adapter and device pairing.
* **Service**: Custom GObject wrapper around BlueZ DBus APIs with keyboard/display agent registration.
* **UI**: Standard status bar icon. Tooltip indicates powered state and active connections.
* **Popup**: Displays adapter power switch, scanning toggle with spinner, and categorized lists of Connected, Paired, and Available devices. Integrates DBus pairing request banner with Accept/Reject buttons.

### 7. Battery (`modules/battery`)
* **Purpose**: Monitors battery capacity, charge state, and power profiles.
* **Service**: Connects to AstalBattery default device and Tuned profiles service.
* **UI**: Battery status icon with a dynamic tooltip displaying percentage and charging status.
* **Popup**: Main view displays large capacity percentage, state (Charging/Discharging), and active Tuned profile (Performance, Balanced, Power Saver) quick buttons. Back button navigates to Advanced details containing time remaining and full list of available profiles.

### 8. Date & Time (`modules/datetime`)
* **Purpose**: Time and date indicator.
* **Service**: Polls local time every second and date every minute.
* **UI**: Vertical stack displaying formatted time (HH:MM) and date (Day, Month DD).
* **Popup**: Displays a standard `Gtk.Calendar` grid.

### 9. Power Menu (`modules/power`)
* **Purpose**: Standard session operations.
* **Service**: Asynchronously triggers systemd commands or Hyprland exit dispatcher.
* **UI**: Colored shutdown symbol (`⏻`) button.
* **Popup**: Popover with Shutdown, Lock (auto-detects locker program), and Sign Out buttons.
