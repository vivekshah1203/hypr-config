# CSS Design System

The status bar employs a centralized, variable-driven CSS Design System located in the `styles/` folder. All modules import and reuse these global tokens to achieve styling consistency across the status bar and its popups.

---

## Folder Structure

```
styles/
├── main.css            # Imports all stylesheets in order
├── colors.css          # Color scheme variables
├── spacing.css         # Padding, margins, and border radii
├── typography.css      # Fonts and text sizing
├── animations.css      # Keyframes and transition speeds
├── bar.css             # Status bar container styles
├── widgets.css         # Bar buttons, labels, and image sizes
└── popup.css           # Popovers, lists, sliders, and switches
```

---

## 1. Design Tokens (Variables)

All variables are defined on the wildcard (`*`) selector to make them available across Gtk widget hierarchies.

### Colors (`styles/colors.css`)
We use a dark modern slate palette, avoiding pure black and keeping a high contrast:
* `--bg-base`: `#1e1e2e` (Status bar background)
* `--bg-surface`: `#252538` (Popups and active buttons surface)
* `--bg-surface-hover`: `#313244` (Button hover states)
* `--bg-accent`: `#89b4fa` (Accent colors for checkmarks/active indicators)
* `--fg-base`: `#cdd6f4` (Primary text color)
* `--fg-muted`: `#a6adc8` (Secondary/muted text)
* `--border-color`: `rgba(255, 255, 255, 0.08)` (Subtle borders)

### Spacing & Corner Radii (`styles/spacing.css`)
Consistent layouts are enforced using standard spacings:
* `--spacing-xs`: `4px`
* `--spacing-sm`: `8px`
* `--spacing-md`: `12px`
* `--spacing-lg`: `16px`
* `--radius-sm`: `6px` (Bar buttons, standard controls)
* `--radius-md`: `10px` (Scrolled windows, child sections)
* `--radius-lg`: `14px` (Main popovers)

### Typography (`styles/typography.css`)
* `--font-family`: `'Outfit', 'Inter', 'Roboto', sans-serif`
* `--font-size-base`: `13px`
* `--font-size-sm`: `11px`
* `--font-size-lg`: `15px`

### Animations (`styles/animations.css`)
* `--transition-fast`: `150ms ease-in-out`
* `--transition-normal`: `250ms cubic-bezier(0.4, 0, 0.2, 1)`

---

## 2. Widget & Popup Sizing Rules

### Widget Sizing (`styles/widgets.css`)
* **Height**: All status bar buttons have a standardized height constraint:
  - `min-height: 28px`
  - Vertical padding: `4px` (`--widget-padding-y`)
  - Horizontal padding: `10px` (`--widget-padding-x`)
* **Icons**: Standard status bar icons are strictly sized to:
  - `min-width: 16px`
  - `min-height: 16px`
  This ensures similar visual weight and avoids oversized icons.

### Popup Sizing (`styles/popup.css`)
Every popover adheres to the same layout:
* **Padding**: `var(--spacing-md)` (12px)
* **Separators**: A subtle border line `1px solid var(--border-color)` with vertical margins of `8px` (`--spacing-sm`).
* **Sliders**: Volumetric sliders have a standardized vertical track size of `min-height: 10px` and track color `var(--bg-surface-hover)`.
* **Switches**: Toggle switches are locked to `min-width: 36px` and `min-height: 20px`.

---

## 3. How to Customise

### Changing Theme Colors
To change the system colors (e.g. to a light theme or nord color scheme), edit the color tokens inside `styles/colors.css`. All components will inherit the values instantly.

### Adjusting Margins or Radii
Modify padding and radii variables inside `styles/spacing.css`. Increasing `--radius-sm` will round status bar buttons, and increasing `--radius-md`/`--radius-lg` will curve the corners of all widget popups.
