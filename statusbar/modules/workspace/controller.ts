import { createComputed, createState } from "ags"

import { switchWorkspace } from "../../utils"
import {
    focusedWorkspace,
    workspaces,
} from "./service"

const [expanded, setExpanded] = createState(false)

export const state = createComputed(() => ({
    expanded: expanded(),
                                           activeId: focusedWorkspace()?.id ?? 1,
                                           // Filter out any workspaces with null/undefined id or name during transitions
                                           workspaces: workspaces().filter(ws => ws != null && ws.id != null),
}))

export function expand() {
    setExpanded(true)
}

export function collapse() {
    setExpanded(false)
}

export function toggleExpanded() {
    setExpanded(!expanded())
}

export function selectWorkspace(id: number) {
    switchWorkspace(id)
        collapse()
}
