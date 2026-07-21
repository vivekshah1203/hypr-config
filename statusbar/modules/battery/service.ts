import { createBinding } from "ags"
import Battery from "gi://AstalBattery"

export const battery = Battery.get_default()

if (!battery) {
    throw new Error("AstalBattery: display battery not found")
}

export const percentage = createBinding(
    battery,
    "percentage",
)

export const charging = createBinding(
    battery,
    "charging",
)

export const state = createBinding(
    battery,
    "state",
)

export const batteryIcon = createBinding(
    battery,
    "batteryIconName",
)

export const capacity = createBinding(
    battery,
    "capacity",
)

export const timeToEmpty = createBinding(
    battery,
    "timeToEmpty",
)

export const timeToFull = createBinding(
    battery,
    "timeToFull",
)
