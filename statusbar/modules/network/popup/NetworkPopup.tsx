import WifiSection from "./WifiSection"
import EthernetSection from "./EthernetSection"
import { Gtk } from "ags/gtk4"

export default function NetworkPopup() {
    return (
        <box
            orientation={Gtk.Orientation.VERTICAL}
            spacing={12}
            cssClasses={["popup-content"]}
        >
            <WifiSection />
            <EthernetSection />
        </box>
    )
}
