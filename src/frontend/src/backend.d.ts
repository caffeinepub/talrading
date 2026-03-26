import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Instrument {
    currentPrice: number;
    name: string;
    changeValue: number;
    changePercentage: number;
}
export interface CompanyStats {
    yearsOfExperience: bigint;
    assetsUnderManagement: number;
    numberOfClients: bigint;
}
export interface backendInterface {
    getCompanyStats(): Promise<CompanyStats>;
    getMarketData(): Promise<Array<Instrument>>;
}
