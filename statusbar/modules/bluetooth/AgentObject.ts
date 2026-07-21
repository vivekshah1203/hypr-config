import { Service, iface, method } from "ags/dbus"
import * as AgentService from "./AgentService"

@iface("org.bluez.Agent1")
export default class AgentObject extends Service {
    @method("o", "u")
    RequestConfirmation(
        device: string,
        passkey: number,
    ): void {
        console.log(
            "[Bluetooth Agent] RequestConfirmation",
            device,
            passkey,
        )
        void AgentService.handleConfirmation(device, passkey)
    }

    @method("o")
    RequestAuthorization(
        device: string,
    ): void {
        console.log(
            "[Bluetooth Agent] RequestAuthorization",
            device,
        )
        void AgentService.handleAuthorization(device)
    }

    @method("o")
    Cancel(
        device: string,
    ): void {
        console.log(
            "[Bluetooth Agent] Cancel",
            device,
        )
        AgentService.handleCancel(device)
    }
}
