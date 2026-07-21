import AstalNetwork from "gi://AstalNetwork"
import AstalBluetooth from "gi://AstalBluetooth"
import { createState } from "ags"

class FlightModeService {
    private readonly network = AstalNetwork.Network.get_default()
    private readonly bluetooth = AstalBluetooth.Bluetooth.get_default()

    private readonly _enabled = createState(false)
    readonly enabledState = this._enabled[0]
    private readonly _setEnabled = this._enabled[1]

    private isTransitioning = false

    get enabled(): boolean {
        return this.enabledState.peek()
    }

    async setEnabled(value: boolean): Promise<void> {
        if (this.isTransitioning) return
        if (this.enabled === value) return

        this.isTransitioning = true
        this._setEnabled(value)

        try {
            const wifi = this.network.get_wifi()
            const adapter = this.bluetooth.adapter

            if (value) {
                // Flight mode ON: Disable WiFi
                if (wifi && wifi.enabled) {
                    wifi.enabled = false
                }
                // Disable Bluetooth
                if (adapter && adapter.powered) {
                    adapter.powered = false
                }
            } else {
                // Flight mode OFF: Restore WiFi
                if (wifi && !wifi.enabled) {
                    wifi.enabled = true
                }
                // Restore Bluetooth
                if (adapter && !adapter.powered) {
                    adapter.powered = true
                }
            }
        } catch (error) {
            console.error("[FlightMode] Error toggling flight mode:", error)
        } finally {
            this.isTransitioning = false
        }
    }
}

export default new FlightModeService()
