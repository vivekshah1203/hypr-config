import { createState } from "ags"
import AgentObject from "./AgentObject"
import Gio from "gi://Gio"
import GLib from "gi://GLib"
import AstalBluetooth from "gi://AstalBluetooth"

export type PairingRequestType =
    | "confirmation"
    | "pin"
    | "passkey"
    | "authorization"

export interface PairingRequest {
    devicePath: string
    deviceName: string
    type: PairingRequestType
    passkey?: number
    pinCode?: string
}

const [pairingRequest, setPairingRequest] = createState<PairingRequest | null>(null)
const agent = new AgentObject()
const AGENT_PATH = "/com/github/vicky/ags/bluetooth/Agent"
const AGENT_NAME = "com.github.vicky.ags.bluetooth"
const AGENT_CAPABILITY = "KeyboardDisplay"

export { pairingRequest }

export function beginRequest(request: PairingRequest): void {
    setPairingRequest(request)
}

export function clearRequest(): void {
    setPairingRequest(null)
}

let activeRequest: {
    resolve: () => void
    reject: (error: Error) => void
} | null = null

function getDeviceName(devicePath: string): string {
    const address = devicePath.split("/").pop()?.replace("dev_", "").replace(/_/g, ":") || ""
    const bt = AstalBluetooth.Bluetooth.get_default()
    const device = bt.devices.find(d => d.address.toLowerCase() === address.toLowerCase())
    return device ? (device.alias || device.name || address) : address
}

export function handleConfirmation(devicePath: string, passkey: number): Promise<void> {
    if (activeRequest) {
        activeRequest.reject(new Error("org.bluez.Error.Canceled"))
    }
    return new Promise<void>((resolve, reject) => {
        activeRequest = { resolve, reject }
        beginRequest({
            devicePath,
            deviceName: getDeviceName(devicePath),
            type: "confirmation",
            passkey,
        })
    })
}

export function handleAuthorization(devicePath: string): Promise<void> {
    if (activeRequest) {
        activeRequest.reject(new Error("org.bluez.Error.Canceled"))
    }
    return new Promise<void>((resolve, reject) => {
        activeRequest = { resolve, reject }
        beginRequest({
            devicePath,
            deviceName: getDeviceName(devicePath),
            type: "authorization",
        })
    })
}

export function handleCancel(devicePath?: string): void {
    if (activeRequest) {
        activeRequest.reject(new Error("org.bluez.Error.Canceled"))
        activeRequest = null
    }
    clearRequest()
}

export async function accept(): Promise<void> {
    if (activeRequest) {
        activeRequest.resolve()
        activeRequest = null
    }
    clearRequest()
}

export async function reject(): Promise<void> {
    if (activeRequest) {
        activeRequest.reject(new Error("org.bluez.Error.Rejected"))
        activeRequest = null
    }
    clearRequest()
}

export async function cancel(): Promise<void> {
    handleCancel()
}

export async function register(): Promise<void> {
    await agent.serve({
        busType: Gio.BusType.SYSTEM,
        name: AGENT_NAME,
        objectPath: AGENT_PATH,
    })

    console.log("[Bluetooth] Agent exported")

    const manager = Gio.DBusProxy.new_sync(
        Gio.bus_get_sync(Gio.BusType.SYSTEM, null),
        Gio.DBusProxyFlags.NONE,
        null,
        "org.bluez",
        "/org/bluez",
        "org.bluez.AgentManager1",
        null,
    )

    manager.call_sync(
        "RegisterAgent",
        new GLib.Variant("(os)", [
            AGENT_PATH,
            AGENT_CAPABILITY,
        ]),
        Gio.DBusCallFlags.NONE,
        -1,
        null,
    )

    manager.call_sync(
        "RequestDefaultAgent",
        new GLib.Variant("(o)", [
            AGENT_PATH,
        ]),
        Gio.DBusCallFlags.NONE,
        -1,
        null,
    )

    console.log("[Bluetooth] Agent registered with BlueZ")
}

export async function unregister(): Promise<void> {
    agent.stop()
}
