import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Submission {
    city: string;
    name: string;
    revenueRange: string;
    missedCalls: bigint;
    referralSource?: string;
    phone: string;
    clinicName: string;
}
export interface Application {
    id: bigint;
    city: string;
    name: string;
    revenueRange: string;
    missedCalls: bigint;
    referralSource?: string;
    timestamp: bigint;
    phone: string;
    clinicName: string;
}
export interface backendInterface {
    getApplication(id: bigint): Promise<Application>;
    getApplications(): Promise<Array<Application>>;
    submitApplication(submission: Submission): Promise<{
        id: bigint;
        timestamp: bigint;
        caller: Principal;
    }>;
}
