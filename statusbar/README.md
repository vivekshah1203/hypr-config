# AGS Modular Status Bar for Hyprland

A polished, modern, and modular status bar for Hyprland built using **AGS 3.1.0 (Astal)**, **GTK4**, **GJS**, and **TypeScript** on Arch Linux. 

This project follows a strict layered architecture, separating user interface, controllers, services, and system interaction utilities to maximize reliability and developer maintainability. It has been standardized to follow a single dark theme design system.

---

## Folder Structure

```
.
├── app.tsx                 # Main application entry point & style loading
├── Makefile                # Task runner for dev, type-checking, and cleanup
├── package.json            # Node dependencies and scripts
├── tsconfig.json           # TypeScript configuration
├── env.d.ts                # TypeScript globals and typings
├── windows/
│   └── Bar.tsx             # GTK4 Top-level Bar window definition
├── widgets/
│   ├── layout/
│   │   └── Layout.tsx      # Main status bar Layout configuration
│   └── common/             # Reusable UI widgets
├── modules/                # Feature modules
│   ├── activewindow/       # Active Window Title module
│   ├── battery/            # Battery & Tuned Power profiles module
│   ├── bluetooth/          # Bluetooth management (w/ DBus agent) module
│   ├── datetime/           # Time, Date, and Calendar module
│   ├── launcher/           # Rofi Application Launcher module
│   ├── network/            # WiFi & Ethernet Network module
│   ├── power/              # System Power Menu (Lock, Logout, Shutdown) module
│   ├── volume/             # Wireplumber Audio Volume module
│   └── workspace/          # Hyprland Workspace dots/switches module
├── services/               # Shared singleton GObject services
├── utils/                  # Shared system and Hyprland IPC utilities
├── styles/                 # Global CSS Design System
│   ├── main.css            # Standard stylesheet entry point importing tokens
│   ├── colors.css          # Color palette tokens (Dark Theme slate/mocha)
│   ├── spacing.css         # Spacing, padding, and corner radius tokens
│   ├── typography.css      # Font family, weight, and size tokens
│   ├── animations.css      # Keyframes and animation transition tokens
│   ├── bar.css             # Bar window CSS rules
│   ├── widgets.css         # Standardized status bar buttons and icons rules
│   └── popup.css           # Standardized popups, sliders, and switches rules
└── docs/                   # Exhaustive project documentation
```

---

## Architecture Overview

The status bar operates on a unidirectional, layered design where:
1. **Widgets (UI)**: Render visual Gtk elements, bind values reactive to state changes, and forward interactions to Controllers.
2. **Controllers**: Act as coordinators between UI events and Services, ensuring components remain decoupled.
3. **Services**: Expose reactive variables, connect to system APIs (e.g. UPower, NetworkManager, Wireplumber, BlueZ DBus) and update values on signal triggers.
4. **Utilities**: Provide low-level Hyprland IPC and process execution wrappers.

For detailed documentation, see [docs/architecture.md](file:///home/vicky/ags/docs/architecture.md).

---

## How to Build & Type Check

To check for TypeScript compiler errors and compile type declarations:
```bash
make check
```

---

## How to Run & Hot-Reload

### Running in Development Mode
To run the status bar in development mode (spawns ags with hot reloading):
```bash
make dev
```

### Reloading manually
To trigger a manual reload of the status bar configurations:
```bash
astal -r
```

---

## How to Debug

If you encounter issues or need to inspect runtime behavior:
1. **Logs**: View AGS log files at `~/.cache/ags/` or check terminal output of `make dev`.
2. **Astal Inspector**: Astal provides an interactive debug/inspect tool to view the active GTK widget tree and properties:
   ```bash
   astal --inspect
   ```
3. **TypeScript checking**: Run `make check` frequently to catch syntax and API mismatches before GJS runs the code.

---

## How to Add New Modules

To add a new module (e.g., `brightness`):
1. **Create the Folder**: Create `modules/brightness/`.
2. **Files**: Populate it with:
   - `config.ts`: Configuration defaults (e.g. step sizes, symbols).
   - `service.ts`: Connects to `brightnessctl` or a sysfs monitor and exports a reactive binding.
   - `widget.tsx`: The UI definition (typically a `<menubutton>` or `<button>`).
   - `module.tsx`: Exports the default widget wrapper.
   - `module.css`: Any custom local overrides (reusing global design tokens).
3. **Register Widget**: Import and add the widget to `widgets/layout/Layout.tsx`.
4. **Register Styling**: Import the module's CSS file inside `app.tsx` and append it to the application's compiled stylesheet.

---

## Reference Documentation

- [docs/architecture.md](file:///home/vicky/ags/docs/architecture.md) — Architectural design, layers, and principles.
- [docs/modules.md](file:///home/vicky/ags/docs/modules.md) — Detailed description of all 8+ integrated modules.
- [docs/css.md](file:///home/vicky/ags/docs/css.md) — The dark theme CSS design system, colors, variables, and layouts.
- [docs/development.md](file:///home/vicky/ags/docs/development.md) — Testing, formatting, and coding standards.
- [docs/packages.md](file:///home/vicky/ags/docs/packages.md) — Required system packages and dependencies.
- [docs/roadmap.md](file:///home/vicky/ags/docs/roadmap.md) — Future goals and roadmap to v1.0.
- [docs/progress.md](file:///home/vicky/ags/docs/progress.md) — Stabilisation metrics, completed work, and RC-1 checklist.
- [docs/changelog.md](file:///home/vicky/ags/docs/changelog.md) — Historical logs of fixes and structural improvements.
