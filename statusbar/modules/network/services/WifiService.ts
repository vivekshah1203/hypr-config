import AstalNetwork from "gi://AstalNetwork"
import { execAsync } from "ags/process"
import { createBinding, createState } from "ags"
import FlightModeService from "./FlightModeService"

class WifiService {
    private readonly network: AstalNetwork.Network
    private readonly wifi: AstalNetwork.Wifi | null

    private readonly stateBinding
    private readonly iconBinding
    private readonly ssidBinding
    private readonly enabledBinding
    private readonly strengthBinding
    private readonly accessPointsBinding
    private readonly activeAccessPointBinding

    private readonly _savedNetworksState = createState(new Set<string>())
    private readonly _savedNetworks = this._savedNetworksState[0]
    private readonly _setSavedNetworks = this._savedNetworksState[1]

    private refreshTimeoutId: ReturnType<typeof setTimeout> | null = null

    private refreshSavedNetworks(): void {
        if (this.refreshTimeoutId !== null)
            return

        this.refreshTimeoutId = setTimeout(() => {
            this.refreshTimeoutId = null
            this.doRefreshSavedNetworks()
        }, 300)
    }

    private async doRefreshSavedNetworks(): Promise<void> {
        try {
            const output = await execAsync("nmcli -t -f NAME connection show")
            const newSet = new Set<string>()

            for (const name of output.split("\n")) {
                const ssid = name.trim()
                if (!ssid)
                    continue
                newSet.add(ssid)
            }
            this._setSavedNetworks(newSet)
        } catch (error) {
            console.error("Failed to refresh saved networks:", error)
        }
    }

    async connect(accessPoint: AstalNetwork.AccessPoint): Promise<void> {
        const ssid = accessPoint.ssid

        if (!ssid)
            return

        try {
            await execAsync(["nmcli", "device", "wifi", "connect", ssid])
            this.refreshSavedNetworks()
        } catch (error) {
            console.error("Failed to connect:", error)
        }
    }

    async disconnect(): Promise<void> {
        if (!this.wifi)
            return

        try {
            await this.wifi.deactivate_connection()
        } catch (error) {
            console.error("Failed to disconnect:", error)
        }
    }

    async connectWithPassword(
        accessPoint: AstalNetwork.AccessPoint,
        password: string,
    ): Promise<void> {
        const ssid = accessPoint.ssid

        if (!ssid)
            return

        try {
            await execAsync([
                "nmcli", "device", "wifi", "connect", ssid, "password", password,
            ])
            this.refreshSavedNetworks()
        } catch (error) {
            console.error("Failed to connect:", error)
        }
    }

    async forget(accessPoint: AstalNetwork.AccessPoint): Promise<void> {
        const ssid = accessPoint.ssid

        if (!ssid)
            return

        try {
            const output = await execAsync("nmcli -t -f NAME,UUID connection show")

            const connection = output
                .split("\n")
                .find(line => line.startsWith(`${ssid}:`))

            if (!connection)
                return

            const [, uuid] = connection.split(":")

            await execAsync(["nmcli", "connection", "delete", "uuid", uuid])
            this.refreshSavedNetworks()
        } catch (error) {
            console.error("Failed to forget network:", error)
        }
    }

    constructor() {
        this.network = AstalNetwork.Network.get_default()
        this.wifi = this.network.get_wifi()

        this.stateBinding = this.wifi ? createBinding(this.wifi, "state") : null
        this.accessPointsBinding = this.wifi ? createBinding(this.wifi, "accessPoints") : null
        this.iconBinding = this.wifi ? createBinding(this.wifi, "iconName") : null
        this.ssidBinding = this.wifi ? createBinding(this.wifi, "ssid") : null
        this.enabledBinding = this.wifi ? createBinding(this.wifi, "enabled") : null
        this.strengthBinding = this.wifi ? createBinding(this.wifi, "strength") : null
        this.activeAccessPointBinding = this.wifi ? createBinding(this.wifi, "activeAccessPoint") : null

        this.refreshSavedNetworks()

        this.wifi?.connect("notify::access-points", () => {
            this.refreshSavedNetworks()
        })
    }

    get stateState() { return this.stateBinding }
    get isAvailable(): boolean { return this.wifi !== null }
    get accessPointsState() { return this.accessPointsBinding }
    get activeAccessPointState() { return this.activeAccessPointBinding }
    get accessPoints() { return this.wifi?.accessPoints ?? [] }
    get enabled(): boolean { return this.wifi?.enabled ?? false }
    get scanning(): boolean { return this.wifi?.scanning ?? false }
    get ssid(): string { return this.wifi?.ssid ?? "" }
    get strength(): number { return this.wifi?.strength ?? 0 }
    get icon(): string { return this.wifi?.iconName ?? "" }

    toggle(): void {
        if (!this.wifi)
            return
        this.wifi.enabled = !this.wifi.enabled
    }

    scan(): void {
        if (FlightModeService.enabled) return
        this.wifi?.scan()
    }

    get iconState() { return this.iconBinding }
    get ssidState() { return this.ssidBinding }

    isConnectedState(accessPoint: AstalNetwork.AccessPoint) {
        if (!this.activeAccessPointBinding)
            throw new Error("WiFi binding is unavailable")

        return this.activeAccessPointBinding.as(
            active => active?.bssid === accessPoint.bssid
        )
    }

    isKnownNetwork(accessPoint: AstalNetwork.AccessPoint) {
        return this._savedNetworks.as(set => set.has(accessPoint.ssid ?? ""))
    }

    get savedNetworksState() { return this._savedNetworks }

    get enabledState() { return this.enabledBinding }
    get strengthState() { return this.strengthBinding }

    get flightModeState() { return FlightModeService.enabledState }
    setFlightMode(value: boolean) { void FlightModeService.setEnabled(value) }
}

export default new WifiService()
