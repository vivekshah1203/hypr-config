import { Gtk } from "ags/gtk4"

import Network from "../../modules/network/module"
import Bluetooth from "../../modules/bluetooth/module"
import Launcher from "../../modules/launcher/module"
import Workspace from "../../modules/workspace/module"
import ActiveWindow from "../../modules/activewindow/module"
import DateTime from "../../modules/datetime/module"
import Battery from "../../modules/battery/module"
import Volume from "../../modules/volume/module"
import Power from "../../modules/power/module"

export default function Layout() {
    return (
        <centerbox cssName="centerbox">
            <box
                $type="start"
                spacing={8}
                halign={Gtk.Align.START}
            >
                <Launcher />
                <Workspace />
            </box>

            <box
                $type="center"
                halign={Gtk.Align.CENTER}
            >
                <ActiveWindow />
            </box>

            <box
                $type="end"
                spacing={8}
                halign={Gtk.Align.END}
            >
                <Volume />
                <Network />
                <Bluetooth />
                <Battery />
                <DateTime />
                <Power />
            </box>
        </centerbox>
    )
}
