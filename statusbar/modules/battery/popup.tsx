import { Gtk } from "ags/gtk4"
import { With } from "ags"
import {
    percentage,
    charging,
    capacity,
    timeToEmpty,
    timeToFull,
} from "./service"
import {
    tunedState,
    selectProfile,
    advancedPopupVisible,
    openAdvancedPopup,
    closeAdvancedPopup,
} from "./controller"
import { batteryConfig } from "./config"

function formatTime(seconds: number): string {
    if (seconds <= 0) return "Unknown"
    const h = Math.floor(seconds / 3600)
    const m = Math.floor((seconds % 3600) / 60)
    return `${h}h ${m}m`
}

function MainBatteryPopup() {
    return (
        <box
            orientation={Gtk.Orientation.VERTICAL}
            spacing={12}
            cssClasses={["popup-content"]}
        >
            {/* Battery Information */}
            <box orientation={Gtk.Orientation.VERTICAL} spacing={4}>
                <label
                    cssClasses={["popup-title"]}
                    label={percentage.as(value => `${Math.round(value * 100)}%`)}
                />
                <label
                    cssClasses={["popup-subtitle"]}
                    label={charging.as(value => (value ? "Charging" : "Discharging"))}
                />
                <label
                    cssClasses={["popup-subtitle"]}
                    label={tunedState.as(state => state.currentProfile || "Unknown Profile")}
                />
            </box>

            <box cssClasses={["popup-separator"]} />

            {/* Quick Profiles */}
            <box orientation={Gtk.Orientation.VERTICAL} spacing={6}>
                <button cssClasses={["popup-button"]} onClicked={() => void selectProfile(batteryConfig.quickProfiles.performance)}>
                    <label label="Performance" />
                </button>
                <button cssClasses={["popup-button"]} onClicked={() => void selectProfile(batteryConfig.quickProfiles.balanced)}>
                    <label label="Balanced" />
                </button>
                <button cssClasses={["popup-button"]} onClicked={() => void selectProfile(batteryConfig.quickProfiles.powersaver)}>
                    <label label="Power Saver" />
                </button>
            </box>

            <box cssClasses={["popup-separator"]} />

            {/* Advanced Button */}
            <button cssClasses={["popup-button"]} onClicked={() => openAdvancedPopup()}>
                <label label="Advanced →" />
            </button>
        </box>
    )
}

function AdvancedBatteryPopup() {
    return (
        <box
            orientation={Gtk.Orientation.VERTICAL}
            spacing={12}
            cssClasses={["popup-content"]}
        >
            <box spacing={8}>
                <button cssClasses={["popup-button"]} onClicked={() => closeAdvancedPopup()}>
                    <label label="← Back" />
                </button>
                <label cssClasses={["popup-title"]} label="Advanced Details" hexpand xalign={0} />
            </box>

            <box cssClasses={["popup-separator"]} />

            {/* Extra Stats */}
            <box orientation={Gtk.Orientation.VERTICAL} spacing={4}>
                <label
                    xalign={0}
                    label={capacity.as(cap => `Capacity: ${Math.round(cap * 100)}%`)}
                />
                <label
                    xalign={0}
                    label={timeToEmpty.as(t => `Time to Empty: ${formatTime(t)}`)}
                />
                <label
                    xalign={0}
                    label={timeToFull.as(t => `Time to Full: ${formatTime(t)}`)}
                />
            </box>

            <box cssClasses={["popup-separator"]} />

            {/* All Profiles */}
            <box orientation={Gtk.Orientation.VERTICAL} spacing={4}>
                <label label="All Profiles:" xalign={0} />
                <scrolledwindow minContentHeight={100} propagateNaturalHeight={false}>
                    <With value={tunedState}>
                        {state => (
                            <box orientation={Gtk.Orientation.VERTICAL} spacing={4}>
                                {state.profiles.map(profile => (
                                    <button
                                        onClicked={() => void selectProfile(profile.name)}
                                        cssClasses={profile.active ? ["active-profile", "popup-button"] : ["popup-button"]}
                                    >
                                        <box spacing={8}>
                                            <label label={profile.active ? "●" : "○"} />
                                            <label label={profile.name} hexpand xalign={0} />
                                        </box>
                                    </button>
                                ))}
                            </box>
                        )}
                    </With>
                </scrolledwindow>
            </box>
        </box>
    )
}

export default function BatteryPopup() {
    return (
        <With value={advancedPopupVisible}>
            {advanced => (advanced ? <AdvancedBatteryPopup /> : <MainBatteryPopup />)}
        </With>
    )
}
