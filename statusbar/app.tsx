import app from "ags/gtk4/app"

import colorsCss from "./styles/colors.css"
import spacingCss from "./styles/spacing.css"
import typographyCss from "./styles/typography.css"
import animationsCss from "./styles/animations.css"
import variablesCss from "./styles/variables.css"
import barCss from "./styles/bar.css"
import widgetsCss from "./styles/widgets.css"
import popupCss from "./styles/popup.css"
import mainCss from "./styles/main.css"

import bluetoothCss from "./modules/bluetooth/module.css"
import batteryCss from "./modules/battery/module.css"
import networkCss from "./modules/network/module.css"
import volumeCss from "./modules/volume/module.css"
import workspaceCss from "./modules/workspace/module.css"
import activeWindowCss from "./modules/activewindow/module.css"
import datetimeCss from "./modules/datetime/module.css"
import powerCss from "./modules/power/module.css"
import Bar from "./windows/Bar"

app.start({
    css: (
        colorsCss +
        spacingCss +
        typographyCss +
        animationsCss +
        variablesCss +
        barCss +
        widgetsCss +
        popupCss +
        mainCss +
        bluetoothCss +
        batteryCss +
        networkCss +
        volumeCss +
        workspaceCss +
        activeWindowCss +
        datetimeCss +
        powerCss
    ),
    main() {
        app.get_monitors().map(Bar)
    },
})
