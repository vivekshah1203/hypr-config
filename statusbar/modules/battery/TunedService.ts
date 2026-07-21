import { createState } from "ags"
import { tuned } from "../../utils/system/tuned"
import type { TunedProfile } from "./types"

export interface TunedState {
    loading: boolean
    currentProfile: string
    profiles: TunedProfile[]
    error: string | null
}

export const [state, setState] = createState<TunedState>({
    loading: false,
    currentProfile: "",
    profiles: [],
    error: null,
})

export async function refresh(): Promise<void> {
    setState(prev => ({
        ...prev,
        loading: true,
        error: null,
    }))

    try {
        const currentProfile = await tuned.getActiveProfile()
        const profiles = await tuned.getProfiles()

        setState({
            loading: false,
            currentProfile,
            profiles,
            error: null,
        })
    } catch (error) {
        setState(prev => ({
            ...prev,
            loading: false,
            error: error instanceof Error
            ? error.message
            : String(error),
        }))
    }
}

export async function setProfile(profile: string): Promise<void> {
    await tuned.setProfile(profile)
    await refresh()
}

void refresh()

