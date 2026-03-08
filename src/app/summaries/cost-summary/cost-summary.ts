import { Component, computed, effect, inject } from '@angular/core';
import { CostRecord, CostRecordService } from '../../services/cost-record.service';

@Component({
  selector: 'app-cost-summary',
  templateUrl: './cost-summary.html',
  styleUrl: './cost-summary.css'
})
export class CostSummary {

  private costRecordService = inject(CostRecordService);
  records = this.costRecordService.records;


  // 総ガソリン代
  totalFuelFee = computed(() =>
    this.records().reduce(
      (sum, r) => sum + r.fuelFee, 0)
  );

  // 総オイル代
  totalOilFee = computed(() =>
    this.records().reduce(
      (sum, r) => sum + r.oilFee,
      0
    )
  );
}