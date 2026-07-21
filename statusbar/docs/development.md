# Development Guide

This document details the development workflow, quality checks, code formatting rules, and debugging techniques for the status bar.

---

## 1. Quality Control & Compilation Checks

The project enforces strict TypeScript check rules:
* **No `any`**: Using `any` is strictly prohibited. Define explicit interfaces or types.
* **Strict Compiler Options**: Submitting code that violates types is rejected.
* Run type verification manually using:
  ```bash
  make check
  ```

---

## 2. Testing Each Module

Before committing release candidates, ensure you test each component for these behaviors:

### Interactive Buttons & Popups
* Click each bar button to verify that the popover opens and aligns correctly.
* Verify click handlers on sliders (e.g. Volume) and toggle switches (e.g. WiFi, Bluetooth, Overamplification).
* Confirm that popups dismiss automatically when clicking outside or toggling the bar button.

### Signal cleanup & Memory leaks
* Verify that dynamic lists (e.g. WiFi access points, Bluetooth device scans) update in-place or rebuild their child rows without leaving orphaned signal handles.
* Use `createComputed` and `createBinding` bindings from Astal to let the framework automatically clean up listeners when a component is unmounted.

---

## 3. Reloading and Hot Reloads

* **Automatic Reloads**: Running the bar in dev mode (`make dev`) automatically watches `.tsx` and `.css` files and performs hot reloads on changes.
* **Forced Reset**: If GJS fails or crashes during a hot reload:
  1. Kill any active instance using `Ctrl+C` or:
     ```bash
     pkill ags
     ```
  2. Reload the daemon:
     ```bash
     astal -r
     ```

---

## 4. Coding Standards

* **Unidirectional flow**: Let widgets track bindings. Perform logic in services and let controllers trigger commands.
* **File Naming**: Keep filenames camelCased or kebab-cased, matching the conventions of each module directory.
* **Formatting**: Maintain clean indentation and remove unused imports or commented-out code before pushing files.
