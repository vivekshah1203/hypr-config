# Architecture

## Project Overview

This project develops a modular status bar for Hyprland using **AGS 3.1.0 (Astal)**, **GTK4**, **GJS**, and **TypeScript** on Arch Linux.

The primary goal is to build a reusable, maintainable and scalable status bar where each feature is implemented as an independent module. The project follows a layered architecture to separate user interface components, business logic and system interaction.

This document describes the current architecture of the project as of Release Candidate (RC-1).

---

## Technology Stack

| Component              | Technology        |
| ---------------------- | ----------------- |
| Operating System       | Arch Linux        |
| Window Manager         | Hyprland          |
| Status Bar Framework   | AGS 3.1.0 (Astal) |
| UI Toolkit             | GTK4              |
| Runtime                | GJS               |
| Language               | TypeScript        |

---

## Design Principles

The project follows these principles:

* **Modular development**: Features are encapsulated.
* **Independent features**: No module depends directly on another module.
* **Shared design system**: Unified stylesheet and variable system in `styles/`.
* **Shared utilities**: Reusable wrappers under `utils/`.
* **Minimal code duplication**: Code reuse through common helpers and services.
* **Unidirectional data flow**: UI binds to Services -> Interactions trigger Controllers -> Controllers invoke Services/Utilities.
* **Configuration-driven behavior**: Customizable settings inside each module's `config.ts`.

---

## Project Layers

```
        UI (Windows / Popups)
                  │
                  ▼
         Widgets (Components)
                  │
                  ▼
             Controllers
                  │
                  ▼
         Services (Reactives)
                  │
                  ▼
             Utilities
                  │
                  ▼
    Astal / Hyprland / Linux APIs
```

Each layer has a single, well-defined responsibility.

---

## Layer Responsibilities

### UI & Widgets
Widgets are responsible only for rendering the interface.
* Displaying information via standard Gtk components.
* Binding data using Astal bindings and computed accessors.
* Forwarding events/clicks to Controllers.
* Widgets **must not** contain business logic or make direct process calls.

### Controllers
Controllers connect widgets to services and utilities.
* Handling user interaction.
* Coordinating widget state and toggles.
* Invoking system actions through services.

### Services
Services provide application state.
* Exposing reactive data via properties and bindings.
* Monitoring system changes through signal listeners.
* Encapsulating daemon APIs (e.g. BlueZ, NetworkManager, UPower, Wireplumber).

### Utilities
Utilities contain shared helper functions.
* Hyprland communication and dispatcher IPC (`utils/hyprland`).
* System command execution wrappers.

---

## Module Philosophy

Every status bar widget is implemented as an independent module under `modules/<name>/`.

A module owns:
1. `config.ts`: Defaults, threshold limits, visual weights, and parameters.
2. `service.ts`: Local reactive state or bindings to daemon APIs.
3. `widget.tsx`: Component layout and UI definitions.
4. `popup.tsx` (optional): Popover details (sliders, switches, scrolled list).
5. `module.tsx`: Exports the entry point wrapper.
6. `module.css` (optional): Component-specific style overrides.

Modules communicate only through shared services or utilities.
