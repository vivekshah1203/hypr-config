import { Gtk } from "ags/gtk4"
import { createComputed, With } from "ags"
import NetworkController from "../controller/NetworkController"

export default function EthernetSection() {
    const ethernet = NetworkController.ethernet

    const statusText = createComputed((track) => {
        if (!ethernet.stateState) return "Unavailable"
        const state = track(ethernet.stateState)
        // UNMANAGED (10), UNAVAILABLE (20) means cable unplugged or disabled
        if (state === 20) return "Cable unplugged"
        if (state === 10) return "Disabled"
        if (state === 100) return "Connected"
        return "Disconnected"
    })

    const ipLabel = createComputed((track) => {
        const ip = track(ethernet.ipState)
        return ip ? `IP: ${ip}` : "IP: None"
    })

    const nameLabel = createComputed((track) => {
        const name = track(ethernet.connectionNameState)
        return name ? `Connection: ${name}` : ""
    })

    const speedLabel = createComputed((track) => {
        if (!ethernet.stateState) return "Speed: 0 Mbps"
        track(ethernet.stateState)
        return `Speed: ${ethernet.speed} Mbps`
    })

    return (
        <box orientation={Gtk.Orientation.VERTICAL} spacing={6}>
            <box orientation={Gtk.Orientation.HORIZONTAL} spacing={8}>
                <label label="Ethernet" hexpand xalign={0} cssClasses={["popup-title"]} />
                <With value={ethernet.managedState}>
                    {(managed) => (
                        <button cssClasses={["popup-button"]} onClicked={() => ethernet.setEnabled(!managed)}>
                            <label label={managed ? "Disable" : "Enable"} />
                        </button>
                    )}
                </With>
            </box>

            <box orientation={Gtk.Orientation.VERTICAL} spacing={2}>
                <label cssClasses={["popup-subtitle"]} label={statusText} xalign={0} />
                <label cssClasses={["popup-subtitle"]} label={ipLabel} xalign={0} />
                <With value={nameLabel}>
                    {(labelVal) => (
                        <label cssClasses={["popup-subtitle"]} label={labelVal} xalign={0} visible={labelVal.length > 0} />
                    )}
                </With>
                <label cssClasses={["popup-subtitle"]} label={speedLabel} xalign={0} />
            </box>
        </box>
    )
}
