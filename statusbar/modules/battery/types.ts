export type BatteryStateType =
| "charging"
| "discharging"
| "full"
| "unknown"
| "pending-charge"
| "pending-discharge";

export interface BatteryInfo {
    available: boolean;

    percentage: number;

    state: BatteryStateType;

    icon: string;

    charging: boolean;

    timeRemaining?: number;

    health?: number;
}

export interface TunedProfile {
    name: string;

    description?: string;

    active: boolean;
}

export interface PowerProfileInfo {
    current: string;

    profiles: TunedProfile[];

    switching: boolean;

    available: boolean;
}

export interface BatteryModuleState {
    battery: BatteryInfo;

    power: PowerProfileInfo;
}
