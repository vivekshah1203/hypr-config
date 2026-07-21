import { Gtk } from "ags/gtk4"
import { With, createComputed } from "ags"
import volumeService from "./service"
import { volumeConfig } from "./config"

export default function VolumePopup() {
    const volume = volumeService.volumeState
    const mute = volumeService.muteState
    const deviceName = volumeService.deviceNameState
    const allowOveramp = volumeService.allowOveramplificationState
    const error = volumeService.errorState

    const sliderValue = createComputed((track) => {
        return track(volume)
    })

    const sliderMax = createComputed((track) => {
        return track(allowOveramp) ? volumeConfig.overamplifiedMax : volumeConfig.normalMax
    })

    return (
        <box
            orientation={Gtk.Orientation.VERTICAL}
            spacing={12}
            cssClasses={["popup-content"]}
        >
            <With value={error}>
                {(err) =>
                    err ? (
                        <label label={err} cssClasses={["volume-popup-error"]} wrap />
                    ) : (
                        <box orientation={Gtk.Orientation.VERTICAL} spacing={10}>
                            {/* Device Name */}
                            <label
                                label={deviceName.as(name => `Device: ${name}`)}
                                xalign={0}
                                cssClasses={["popup-title"]}
                                wrap
                            />

                            {/* Volume Slider and Mute */}
                            <box orientation={Gtk.Orientation.HORIZONTAL} spacing={8} valign={Gtk.Align.CENTER}>
                                <button
                                    onClicked={() => volumeService.toggleMute()}
                                    cssClasses={["popup-button"]}
                                >
                                    <label label={mute.as(isMuted => (isMuted ? "🔇" : "🔊"))} />
                                </button>

                                <slider
                                    hexpand
                                    value={sliderValue}
                                    min={0}
                                    max={sliderMax}
                                    drawValue={false}
                                    $={(self) => {
                                        self.connect("value-changed", () => {
                                            volumeService.setVolume(self.value)
                                        })
                                    }}
                                />

                                <label
                                    label={volume.as(vol => `${Math.round(vol * 100)}%`)}
                                    xalign={1}
                                />
                            </box>

                            {/* Checkbox / Switch for Overamplification */}
                            <box orientation={Gtk.Orientation.HORIZONTAL} spacing={8} valign={Gtk.Align.CENTER}>
                                <label cssClasses={["popup-subtitle"]} label="Allow Volume Above 100%" hexpand xalign={0} />
                                <switch
                                    active={allowOveramp}
                                    onStateSet={(_self, state) => {
                                        volumeService.setAllowOveramplification(state)
                                        return true
                                    }}
                                />
                            </box>
                        </box>
                    )
                }
            </With>
        </box>
    )
}
