import AstalNetwork from "gi://AstalNetwork"
import { createBinding, createState } from "ags"
import { execAsync } from "ags/process"

class EthernetService {
    private readonly network: AstalNetwork.Network
    private readonly wired: AstalNetwork.Wired | null
    private readonly stateBinding
    private readonly iconBinding

    private readonly _ipState = createState("")
    readonly ipState = this._ipState[0]
    private readonly _setIp = this._ipState[1]

    private readonly _connectionNameState = createState("")
    readonly connectionNameState = this._connectionNameState[0]
    private readonly _setConnectionName = this._connectionNameState[1]

    private readonly _managedState = createState(false)
    readonly managedState = this._managedState[0]
    private readonly _setManaged = this._managedState[1]

    private speakerSignalIds: number[] = []

    constructor() {
        this.network = AstalNetwork.Network.get_default()
        this.wired = this.network.get_wired()
        this.stateBinding = this.wired
            ? createBinding(this.wired, "state")
            : null
        this.iconBinding = this.wired
            ? createBinding(this.wired, "iconName")
            : null

        if (this.wired) {
            const update = () => {
                this.updateWiredProperties()
            }
            this.wired.connect("notify::state", update)
            
            const device = this.wired.get_device()
            if (device) {
                device.connect("notify::ip4-config", update)
                device.connect("notify::state", update)
                device.connect("notify::active-connection", update)
                device.connect("notify::managed", update)
            }
            update()
        }
    }

    private updateWiredProperties() {
        if (!this.wired) {
            this._setIp("")
            this._setConnectionName("")
            this._setManaged(false)
            return
        }

        const device = this.wired.get_device()
        if (!device) {
            this._setIp("")
            this._setConnectionName("")
            this._setManaged(false)
            return
        }

        this._setManaged(device.managed)

        const ip4 = device.get_ip4_config()
        const addresses = ip4?.get_addresses()
        const ip = (addresses && addresses.length > 0) ? addresses[0].get_address() : ""
        this._setIp(ip)

        const activeConn = device.get_active_connection()
        const name = activeConn ? activeConn.get_id() : ""
        this._setConnectionName(name)
    }

    async setEnabled(enabled: boolean): Promise<void> {
        if (!this.wired) return
        const device = this.wired.get_device()
        if (!device) return
        const iface = device.get_iface()
        if (!iface) return
        
        try {
            await execAsync(["nmcli", "device", "set", iface, "managed", enabled ? "yes" : "no"])
        } catch (error) {
            console.error(`Failed to set Ethernet enabled to ${enabled}:`, error)
        }
    }

    get stateState() {
        return this.stateBinding
    }

    get iconState() {
        return this.iconBinding
    }

    get isAvailable(): boolean {
        return this.wired !== null
    }

    get speed(): number {
        return this.wired?.speed ?? 0
    }

    get icon(): string {
        return this.wired?.iconName ?? ""
    }

    get connected(): boolean {
        return this.wired?.state === 100
    }

    get state() {
        return this.wired?.state
    }

    get internet() {
        return this.wired?.internet
    }
}

export default new EthernetService()
