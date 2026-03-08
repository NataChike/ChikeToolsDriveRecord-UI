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
  records = this.monthlyRecordService.records;

  totalMileage = computed(() =>
    this.records().reduce((sum, r) => sum + r.mileage, 0)
  );

  averageAfe = computed(() => {
    const records = this.records();
    if (!records.length) return 0;

    const total = records.reduce((sum, r) => sum + r.afe, 0);
    return total / records.length;
  });
}