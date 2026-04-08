import { Component, computed, inject} from '@angular/core';
import { MovementRecordService } from '../../services/movement-record.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-movement-summary',
  imports: [CommonModule],
  templateUrl: './movement-summary.html',
  styleUrl: './movement-summary.css'
})
export class MovementSummary {
  private movementRecordService = inject(MovementRecordService);
  records = this.movementRecordService.records;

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