import { Gtk } from "ags/gtk4"
import NetworkController from "../controller/NetworkController"
import { With, createComputed } from "ags"
import WifiNetworkRow from "./WifiNetworkRow"

export default function WifiSection() {
    const wifi = NetworkController.wifi
    const accessPoints = wifi.accessPointsState!

    const statusLabel = createComputed((track) => {
        const enabled = track(wifi.enabledState!)
        if (!enabled) return "Disabled"

        const ssid = wifi.ssidState ? track(wifi.ssidState) : ""
        return ssid ? `Connected: ${ssid}` : "Enabled (Not Connected)"
    })

    return (
        <box orientation={Gtk.Orientation.VERTICAL} spacing={3}>
            {/* Flight Mode Row */}
            <box orientation={Gtk.Orientation.HORIZONTAL} spacing={8}>
                <label label="Flight Mode" hexpand xalign={0} cssClasses={["popup-title"]} />
                <With value={wifi.flightModeState}>
                    {(flightMode) => (
                        <switch
                            active={flightMode}
                            onStateSet={(_self, state) => {
                                wifi.setFlightMode(state)
                                return true
                            }}
                        />
                    )}
                </With>
            </box>

            <label
                cssClasses={["popup-subtitle"]}
                xalign={0}
                label={wifi.enabledState!.as(
                    (enabled) => `Wifi: ${enabled ? "On" : "Off"}`
                )}
            />

            <label cssClasses={["popup-subtitle"]} xalign={0} label={statusLabel} />

            <button cssClasses={["popup-button"]} onClicked={() => wifi.toggle()}>
                <label
                    label={wifi.enabledState!.as((enabled) =>
                        enabled ? "Disable WiFi" : "Enable WiFi"
                    )}
                />
            </button>

            <button cssClasses={["popup-button"]} sensitive={wifi.enabledState!} onClicked={() => wifi.scan()}>
                <label label="Scan Networks" />
            </button>

            <With value={wifi.enabledState!}>
                {(enabled) =>
                    enabled ? (
                        <scrolledwindow minContentHeight={150} propagateNaturalHeight={false}>
                            <box orientation={Gtk.Orientation.VERTICAL}>
                                <With value={accessPoints}>
                                    {(points) => (
                                        <box orientation={Gtk.Orientation.VERTICAL} spacing={3}>
                                            {points.length === 0 ? (
                                                <label label="No WiFi Networks" />
                                            ) : (
                                                points.map((ap) => <WifiNetworkRow accessPoint={ap} />)
                                            )}
                                        </box>
                                    )}
                                </With>
                            </box>
                        </scrolledwindow>
                    ) : (
                        <label cssClasses={["popup-subtitle"]} label="WiFi is disabled" />
                    )
                }
            </With>
        </box>
    )
}
