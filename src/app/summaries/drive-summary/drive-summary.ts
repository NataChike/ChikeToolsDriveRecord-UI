import { Component, effect, inject } from '@angular/core';
import { MonthlyRecordService } from '../../services/monthly-record.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-drive-summary',
  imports: [CommonModule],
  templateUrl: './drive-summary.html',
  styleUrl: './drive-summary.css'
})
export class DriveSummary {

  private monthlyRecordService = inject(MonthlyRecordService);

  totalMileage = 0;
  averageAfe = 0;

  constructor() {

    effect(() => {

      const records = this.monthlyRecordService.records();

      if (records.length === 0) {
        this.totalMileage = 0;
        this.averageAfe = 0;
        return;
      }

      // 総走行距離
      const totalMileage = records.reduce(
        (sum, r) => sum + r.mileage,
        0
      );

      // 小数第2位で四捨五入
      this.totalMileage = Math.round(totalMileage * 100) / 100;

      // 平均燃費
      const totalAfe = records.reduce(
        (sum, r) => sum + r.afe,
        0
      );

      const avg = totalAfe / records.length;

      // 小数第2位で四捨五入
      this.averageAfe = Math.round(avg * 100) / 100;

    });

  }

}