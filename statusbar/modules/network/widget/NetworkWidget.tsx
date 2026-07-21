import { Gtk } from "ags/gtk4"
import { createComputed } from "ags"
import { primaryInterface } from "../services/RouteService"
import NetworkController from "../controller/NetworkController"
import NetworkPopup from "../popup/NetworkPopup"

export default function NetworkWidget() {
    const wifi = NetworkController.wifi
    const ethernet = NetworkController.ethernet

    const label = createComputed((track) => {
        const iface = track(primaryInterface)
        if (iface.startsWith("en")) {
            return "Ethernet"
        }
        if (iface.startsWith("wl")) {
            const ssid = wifi.ssidState ? track(wifi.ssidState) : ""
            return ssid || "WiFi"
        }
        return "Disconnected"
    })

    const icon = createComputed((track) => {
        const iface = track(primaryInterface)
        if (iface.startsWith("en")) {
            return ethernet.iconState ? track(ethernet.iconState) : "network-wired-offline-symbolic"
        }
        if (iface.startsWith("wl")) {
            return wifi.iconState ? track(wifi.iconState) : "network-wireless-offline-symbolic"
        }
        return "network-offline-symbolic"
    })

    return (
        <menubutton 
            cssClasses={["status-button"]} 
            tooltipText={label}
            hexpand={false}
        >
            <popover>
                <NetworkPopup />
            </popover>

            <box valign={Gtk.Align.CENTER}>
                <image iconName={icon} cssClasses={["status-icon"]} />
            </box>
        </menubutton>
    )
}
