import { Gtk } from "ags/gtk4"

import { launcherConfig } from "./config"
import { launchRofi } from "./service"

export default function LauncherWidget() {
    return (
        <button
        $type="start"
        hexpand={false}
        halign={Gtk.Align.CENTER}
        tooltipText={launcherConfig.tooltip}
        onClicked={launchRofi}
        cssClasses={["status-button"]}
        >
        <label label={launcherConfig.icon} cssClasses={["status-icon"]} />
        </button>
    )
}
