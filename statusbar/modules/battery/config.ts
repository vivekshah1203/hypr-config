export const batteryConfig = {
    showPercentage: true,

    showBatteryIcon: true,

    showPowerModeIcon: true,

    showRemainingTime: false,

    showBatteryHealth: false,

    popupWidth: 320,

    popupHeight: 420,

    enableAnimations: true,

    quickProfiles: {
        performance: "throughput-performance",

        balanced: "balanced",

        powersaver: "powersave",
    },
} as const;
