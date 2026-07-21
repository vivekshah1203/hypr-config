# Changelog

All notable changes to this project will be documented in this file.

---

## [0.1.0-RC-1] - 2026-07-15

### Added
* Dedicated CSS design system inside `styles/` defining standard variables, colors, spacing, layout paddings, transitions, and unified popover sizes.
* Dynamic tooltips for Volume, Network, and Battery bar buttons to show detailed percentages/state when hovering over the icons.
* Workspace dot icons (`` for active, `` for occupied, `` for empty) instead of text numbers.

### Changed
* Rearranged Status Bar Layout:
  - Start: `Launcher`, `Workspace`
  - Center: `ActiveWindow`
  - End: `Volume`, `Network`, `Bluetooth`, `Battery`, `DateTime`, `Power`
* Moved the `Power` widget from the start section to the end of the end section.
* Disabled `hexpand` on the `Launcher` and `Battery` widgets to allow the center box to align correctly and avoid size distortion.
* Removed text labels from `Volume`, `Network`, and `Battery` status bar entries to enforce icon-only representations.
* Replaced `any` return types inside `modules/bluetooth/AgentObject.ts` with type-safe `void` to enforce strict type checking.

### Fixed
* Fixed `switchWorkspace` command under `utils/hyprland/commands.ts` to use standard Hyprland `workspace` dispatcher instead of invalid Lua-style message dispatcher.
* Cleaned up commented out imports and JSX elements inside `modules/network/popup/NetworkPopup.tsx`.
