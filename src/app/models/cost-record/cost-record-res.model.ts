export interface CostRecordRes {
    fuelAmount: number;
    fuelFee: number;
    oilFee: number;
    yearMonth: string;
    otherCost: Record<string, number>;
}