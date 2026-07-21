import AstalWp from "gi://AstalWp"
import { createState } from "ags"
import { volumeConfig } from "./config"

class VolumeService {
    private wp: AstalWp.Wp | null = null
    private speaker: AstalWp.Endpoint | null = null
    private speakerSignalIds: number[] = []

    private readonly _volume = createState(0)
    readonly volumeState = this._volume[0]
    private readonly _setVolume = this._volume[1]

    private readonly _mute = createState(false)
    readonly muteState = this._mute[0]
    private readonly _setMute = this._mute[1]

    private readonly _deviceName = createState("No Device")
    readonly deviceNameState = this._deviceName[0]
    private readonly _setDeviceName = this._deviceName[1]

    private readonly _allowOveramplification = createState(false)
    readonly allowOveramplificationState = this._allowOveramplification[0]
    private readonly _setAllowOveramplification = this._allowOveramplification[1]

    private readonly _error = createState<string | null>(null)
    readonly errorState = this._error[0]
    private readonly _setError = this._error[1]

    constructor() {
        try {
            this.wp = AstalWp.get_default()
            if (!this.wp) {
                this._setError("PipeWire/WirePlumber unavailable")
                return
            }

            const updateSpeaker = () => {
                this.disconnectSpeaker()
                this.speaker = this.wp!.get_default_speaker()
                if (this.speaker) {
                    this.speakerSignalIds = [
                        this.speaker.connect("notify::volume", () => this.syncProperties()),
                        this.speaker.connect("notify::mute", () => this.syncProperties()),
                        this.speaker.connect("notify::description", () => this.syncProperties()),
                    ]
                    this._setError(null)
                } else {
                    this._setError("No audio device / default sink")
                }
                this.syncProperties()
            }

            this.wp.connect("notify::default-speaker", updateSpeaker)
            updateSpeaker()
        } catch (error) {
            console.error("[VolumeService] Initialization failed:", error)
            this._setError(error instanceof Error ? error.message : String(error))
        }
    }

    private disconnectSpeaker() {
        if (this.speaker) {
            for (const id of this.speakerSignalIds) {
                try {
                    this.speaker.disconnect(id)
                } catch (e) {}
            }
            this.speakerSignalIds = []
            this.speaker = null
        }
    }

    private syncProperties() {
        if (this.speaker) {
            this._setVolume(this.speaker.volume)
            this._setMute(this.speaker.mute)
            this._setDeviceName(this.speaker.description || this.speaker.name || "Default Speaker")
        } else {
            this._setVolume(0)
            this._setMute(true)
            this._setDeviceName("No audio device")
        }
    }

    setVolume(value: number) {
        if (!this.speaker) return

        const max = this.allowOveramplification ? volumeConfig.overamplifiedMax : volumeConfig.normalMax
        const volumeVal = Math.max(0, Math.min(max, value))
        
        this.speaker.volume = volumeVal
        this._setVolume(volumeVal)
    }

    setMute(mute: boolean) {
        if (!this.speaker) return
        this.speaker.mute = mute
        this._setMute(mute)
    }

    toggleMute() {
        this.setMute(!this.muteState.peek())
    }

    get allowOveramplification(): boolean {
        return this.allowOveramplificationState.peek()
    }

    setAllowOveramplification(allow: boolean) {
        this._setAllowOveramplification(allow)
        if (!allow && this.volumeState.peek() > 1.0) {
            this.setVolume(1.0)
        }
    }
}

export default new VolumeService()
