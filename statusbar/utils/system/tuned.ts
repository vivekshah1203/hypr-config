import Gio from "gi://Gio"
import GLib from "gi://GLib"
import type { TunedProfile } from "../../modules/battery/types"

export class Tuned {
    private dbusCall(
        methodName: string,
        parameters: GLib.Variant | null,
        replyType: GLib.VariantType | null
    ): Promise<GLib.Variant> {
        const connection = Gio.DBus.system
        return new Promise((resolve, reject) => {
            connection.call(
                "com.redhat.tuned",
                "/Tuned",
                "com.redhat.tuned.control",
                methodName,
                parameters,
                replyType,
                Gio.DBusCallFlags.NONE,
                -1,
                null,
                (conn, res) => {
                    if (!conn) {
                        reject(new Error("No D-Bus connection available."))
                        return
                    }
                    try {
                        const reply = conn.call_finish(res)
                        resolve(reply)
                    } catch (e) {
                        reject(e)
                    }
                }
            )
        })
    }

    async getProfiles(): Promise<TunedProfile[]> {
        const active = await this.getActiveProfile()
        const reply = await this.dbusCall(
            "profiles2",
            null,
            new GLib.VariantType("(a(ss))")
        )
        const [profilesList] = reply.recursiveUnpack<[[string, string][]]>()

        return profilesList.map(([name, description]) => ({
            name,
            description: description || undefined,
            active: name === active,
        }))
    }

    async getActiveProfile(): Promise<string> {
        const reply = await this.dbusCall(
            "active_profile",
            null,
            new GLib.VariantType("(s)")
        )
        const [activeProfile] = reply.recursiveUnpack<[string]>()
        return activeProfile.trim()
    }

    async setProfile(profile: string): Promise<void> {
        const switchParams = GLib.Variant.new_tuple([
            GLib.Variant.new_string(profile),
        ])
        const reply = await this.dbusCall(
            "switch_profile",
            switchParams,
            new GLib.VariantType("((bs))")
        )
        const [[success, message]] = reply.recursiveUnpack<[[boolean, string]]>()
        if (!success) {
            throw new Error(`Failed to switch profile: ${message}`)
        }
    }
}

export const tuned = new Tuned()
