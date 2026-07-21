import GLib from "gi://GLib"
import { createPoll } from "ags/time"

import { datetimeConfig } from "./config"

export const time = createPoll("", 1000, () =>
    GLib.DateTime.new_now_local().format(datetimeConfig.timeFormat) ?? "",
)

export const date = createPoll("", 60000, () =>
    GLib.DateTime.new_now_local().format(datetimeConfig.dateFormat) ?? "",
)
