import { Component, effect, inject } from '@angular/core';
import { CostRecord, CostRecordService } from '../../services/cost-record.service';

@Component({
  selector: 'app-cost-summary',
  templateUrl: './cost-summary.html',
  styleUrl: './cost-summary.css'
})
export class CostSummary {

  private costRecordService = inject(CostRecordService);
  records: CostRecord[] = [];
  totalFuelFee = 0;
  totalOilFee = 0;

  constructor() {
    effect(() => {
      const records = this.costRecordService.records();
      this.createSummary(records);
    });
  }

  private createSummary(records: CostRecord[]) {
    console.log(records.length);
    // if (records.length === 0) {
    //   this.totalFuelFee = 0;
    //   this.totalOilFee = 0;
    //   return;
    // }

    // 総ガソリン代
    this.totalFuelFee = records.reduce(
      (sum, r) => sum + r.fuelFee,
      0
    );

    // 総オイル代
    this.totalOilFee = records.reduce(
      (sum, r) => sum + r.oilFee,
      0
    );
  }
}