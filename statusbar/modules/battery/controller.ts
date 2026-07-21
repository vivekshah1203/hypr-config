import { createState } from "ags"

import * as tunedService from "./TunedService"

export const [popupVisible, setPopupVisible] =
createState(false)

export const [advancedPopupVisible, setAdvancedPopupVisible] =
createState(false)

export function togglePopup() {
    setPopupVisible(prev => !prev)

    if (popupVisible.peek()) {
        setAdvancedPopupVisible(false)
    }
}

export function openPopup() {
    setPopupVisible(true)
}

export function closePopup() {
    setPopupVisible(false)
    setAdvancedPopupVisible(false)
}

export function openAdvancedPopup() {
    setAdvancedPopupVisible(true)
}

export function closeAdvancedPopup() {
    setAdvancedPopupVisible(false)
}

export async function refreshPowerProfiles() {
    await tunedService.refresh()
}

export async function selectProfile(profile: string) {
    console.trace("[Battery] selectProfile:", profile)

    try {
        await tunedService.setProfile(profile)
    } catch (error) {
        console.error("[Battery] Failed to switch profile:", error)
    }
}

export const tunedState = tunedService.state
