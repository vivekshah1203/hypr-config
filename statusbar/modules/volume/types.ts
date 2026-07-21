export interface VolumeState {
    volume: number
    mute: boolean
    deviceName: string
    allowOveramplification: boolean
    error: string | null
}
