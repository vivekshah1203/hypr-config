import AstalNetwork from "gi://AstalNetwork"
import { Gtk } from "ags/gtk4"
import Gtk4 from "gi://Gtk?version=4.0"
import { createState, With } from "ags"
import NetworkController from "../controller/NetworkController"

interface WifiNetworkRowProps {
    accessPoint: AstalNetwork.AccessPoint
}

export default function WifiNetworkRow({ accessPoint }: WifiNetworkRowProps) {
    const wifi = NetworkController.wifi
    const [expanded, setExpanded] = createState(false)
    const [enteringPassword, setEnteringPassword] = createState(false)
    const passwordBuffer = new Gtk4.EntryBuffer()

    const isConnected = wifi.isConnectedState(accessPoint)
    const isKnown = wifi.isKnownNetwork(accessPoint)

    return (
        <box orientation={Gtk.Orientation.VERTICAL} spacing={4}>
            <button
                cssClasses={["popup-button"]}
                sensitive={NetworkController.wifi.enabledState!}
                onClicked={() => setExpanded((v) => !v)}
            >
                <box hexpand spacing={8} orientation={Gtk.Orientation.HORIZONTAL}>
                    <label hexpand xalign={0} label={accessPoint.ssid ?? "<Hidden>"} />
                    <label label={`${accessPoint.strength}%`} />
                </box>
            </button>

            <box visible={expanded} spacing={7}>
                <box orientation={Gtk.Orientation.HORIZONTAL} spacing={6}>
                    <With value={enteringPassword}>
                        {(editing) =>
                            editing ? (
                                <box orientation={Gtk.Orientation.HORIZONTAL} spacing={6} hexpand>
                                    <entry
                                        buffer={passwordBuffer}
                                        hexpand
                                        visibility={false}
                                        placeholderText="Password"
                                    />
                                    <button
                                        cssClasses={["popup-button"]}
                                        onClicked={() => {
                                            wifi.connectWithPassword(accessPoint, passwordBuffer.text)
                                            setEnteringPassword(false)
                                        }}
                                    >
                                        <label label="✓" />
                                    </button>
                                    <button cssClasses={["popup-button"]} onClicked={() => setEnteringPassword(false)}>
                                        <label label="✕" />
                                    </button>
                                </box>
                            ) : (
                                <box orientation={Gtk.Orientation.HORIZONTAL} spacing={6}>
                                    <With value={isConnected}>
                                        {(connected) =>
                                            connected ? (
                                                <button cssClasses={["popup-button"]} onClicked={() => wifi.disconnect()}>
                                                    <label label="Disconnect" />
                                                </button>
                                            ) : (
                                                <button
                                                    cssClasses={["popup-button"]}
                                                    onClicked={() => {
                                                        if (accessPoint.requiresPassword && !isKnown.peek()) {
                                                            setEnteringPassword(true)
                                                        } else {
                                                            wifi.connect(accessPoint)
                                                        }
                                                    }}
                                                >
                                                    <label label="Connect" />
                                                </button>
                                            )
                                        }
                                    </With>
                                </box>
                            )
                        }
                    </With>

                    <With value={enteringPassword}>
                        {(editing) =>
                            !editing ? (
                                <box orientation={Gtk.Orientation.HORIZONTAL}>
                                    <With value={isKnown}>
                                        {(known) =>
                                            known ? (
                                                <button cssClasses={["popup-button"]} onClicked={() => wifi.forget(accessPoint)}>
                                                    <label label="Forget" />
                                                </button>
                                            ) : (
                                                <box />
                                            )
                                        }
                                    </With>
                                </box>
                            ) : (
                                <box />
                            )
                        }
                    </With>
                </box>
            </box>
        </box>
    )
}
