import { Component, effect, inject } from '@angular/core';
import { MonthlyRecord, MonthlyRecordService } from '../../services/monthly-record.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-drive-summary',
  imports: [CommonModule],
  templateUrl: './drive-summary.html',
  styleUrl: './drive-summary.css'
})
export class DriveSummary {

  private monthlyRecordService = inject(MonthlyRecordService);
  records: MonthlyRecord[] = [];
  totalMileage = 0;
  averageAfe = 0;

  constructor() {
    effect(() => {
      const records = this.monthlyRecordService.records();
      this.createSummary(records);
    });
  }

  private createSummary(records: MonthlyRecord[]) {
    // if (records.length === 0) {
    //   this.totalMileage = 0;
    //   this.averageAfe = 0;
    //   return;
    // }
    // 総走行距離
    this.totalMileage = records.reduce(
      (sum, r) => sum + r.mileage,
      0
    );

    // 平均燃費（平均値）
    const totalAfe = records.reduce(
      (sum, r) => sum + r.afe,
      0
    );

    this.averageAfe = totalAfe / records.length;

  }
}