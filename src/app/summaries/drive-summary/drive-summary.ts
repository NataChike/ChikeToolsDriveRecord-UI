import { Component, computed, effect, inject, signal } from '@angular/core';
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
  // records: MonthlyRecord[] = [];
  // totalMileage = 0;
  // averageAfe = 0;
  // records = this.monthlyRecordService.records();
  records = signal<MonthlyRecord[]>([]);
  // constructor() {
  //   effect(() => {
  //     const records = this.monthlyRecordService.records();
  //     this.createSummary(records);
  //   });
  // }
  totalMileage = computed(() =>
    this.records().reduce((sum, r) => sum + r.mileage, 0)
  );

  averageAfe = computed(() => {
    const records = this.records();
    if (!records.length) return 0;

    const total = records.reduce((sum, r) => sum + r.afe, 0);
    return total / records.length;
  });
  // private createSummary(records: MonthlyRecord[]) {
  //   // if (records.length === 0) {
  //   //   this.totalMileage = 0;
  //   //   this.averageAfe = 0;
  //   //   return;
  //   // }
  //   // 総走行距離
  //   this.totalMileage = records.reduce(
  //     (sum, r) => sum + r.mileage,
  //     0
  //   );

  //   // 平均燃費（平均値）
  //   const totalAfe = records.reduce(
  //     (sum, r) => sum + r.afe,
  //     0
  //   );

  //   this.averageAfe = totalAfe / records.length;

  // }
}