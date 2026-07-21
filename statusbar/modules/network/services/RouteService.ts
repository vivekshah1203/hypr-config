import AstalNetwork from "gi://AstalNetwork"
import { createBinding } from "ags"

// BEFORE: createPoll(..., 2000, "ip route") spawned a process every
// 2 seconds, then parsed its stdout with a regex, just to find out
// which interface ("en*" vs "wl*") was currently primary.
//
// AstalNetwork.Network already tracks this natively as the `primary`
// property (none/wired/wifi), updated by signal the moment NetworkManager
// changes it - no polling, no subprocess, no string parsing required.
const network = AstalNetwork.Network.get_default()
const primaryBinding = createBinding(network, "primary")

// Exposes the same "en..." / "wl..." / "" shape the old primaryInterface
// binding produced, so NetworkWidget doesn't need to change at all.
export const primaryInterface = primaryBinding.as((primary) => {
    switch (primary) {
        case AstalNetwork.Primary.WIRED:
            return "en0"
        case AstalNetwork.Primary.WIFI:
            return "wl0"
        default:
            return ""
    }
})
