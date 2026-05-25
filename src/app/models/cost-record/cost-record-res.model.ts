export interface CostRecordRes {
    fuelAmount: number;
    fuelFee: number;
    oilFee: number;
    otherCost: Record<string, number>;
    year_month: string;
}