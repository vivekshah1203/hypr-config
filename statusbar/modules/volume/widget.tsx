import { Gtk } from "ags/gtk4"
import { createComputed } from "ags"
import volumeService from "./service"
import VolumePopup from "./popup"

function getVolumeIcon(volume: number, mute: boolean): string {
    if (mute || volume === 0) return "audio-volume-muted-symbolic"
    if (volume < 0.34) return "audio-volume-low-symbolic"
    if (volume < 0.67) return "audio-volume-medium-symbolic"
    return "audio-volume-high-symbolic"
}

export default function VolumeWidget() {
    const mute = volumeService.muteState
    const error = volumeService.errorState

    const labelText = createComputed((track) => {
        const err = track(error)
        if (err) return "ERR"
        const isMuted = track(mute)
        if (isMuted) return ""
        const vol = track(volumeService.volumeState)
        return `${Math.round(vol * 100)}%`
    })

    const iconName = createComputed((track) => {
        const err = track(error)
        if (err) return "audio-volume-muted-symbolic"
        const isMuted = track(mute)
        const vol = track(volumeService.volumeState)
        return getVolumeIcon(vol, isMuted)
    })

    const tooltip = createComputed((track) => {
        const err = track(error)
        if (err) return `Audio error: ${err}`
        const name = track(volumeService.deviceNameState)
        const isMuted = track(mute)
        if (isMuted) return `Muted (${name})`
        const vol = track(volumeService.volumeState)
        return `Volume: ${Math.round(vol * 100)}% (${name})`
    })

    return (
        <menubutton
            cssClasses={["status-button"]}
            tooltipText={tooltip}
            hexpand={false}
        >
            <popover>
                <VolumePopup />
            </popover>

            <box valign={Gtk.Align.CENTER}>
                <image iconName={iconName} cssClasses={["status-icon"]} />
            </box>
        </menubutton>
    )
}
