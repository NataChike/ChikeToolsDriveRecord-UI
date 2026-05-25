import {
  Component,
  effect,
  ElementRef,
  inject,
  OnDestroy,
  ViewChild,
} from '@angular/core';
import { ChartConfiguration, Chart, registerables } from 'chart.js';
import { MovementRecordService } from '../../services/movement-record.service';
import { MovementRecordRes } from '../../models/movement-record/movement-record-res.model';
Chart.register(...registerables);

@Component({
  selector: 'app-movement-chart',
  imports: [],
  templateUrl: './movement-chart.html',
  styleUrl: './movement-chart.css',
})
export class MovementChart implements OnDestroy {

  @ViewChild('movementChart')
  private chartCanvas!: ElementRef<HTMLCanvasElement>;

  private movementRecordService = inject(MovementRecordService);

  records: MovementRecordRes[] = [];
  private chart?: Chart;

  constructor() {
    //最初にeffectを登録（常にsignalを監視）
    effect(() => {
      const records = this.movementRecordService.records();
      if (!this.chartCanvas || records.length === 0) return;

      this.createChart(records);
    });
  }

  private createChart(records: MovementRecordRes[]) {
    // 既存チャート破棄
    this.chart?.destroy();
    const mileageData = records.map(r => r.mileage);
    const afeData = records.map(r => r.afe);
    const labels = records.map(r => r.year_month.substring(0, 7));

    const config: ChartConfiguration = {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: '走行距離',
            data: mileageData,
            yAxisID: 'mileageY'
          },
          {
            label: '平均燃費',
            data: afeData,
            yAxisID: 'afeY'
          }
        ],
      },
      options: {
        responsive: true,
        scales: {
          mileageY: {
            type: 'linear',
            position: 'left',
            title: {
              display: true,
              text: 'km'
            }
          },
          afeY: {
            type: 'linear',
            position: 'right',
            title: {
              display: true,
              text: 'km/L'
            },
            grid: {
              drawOnChartArea: false
            }
          }
        }
      }
    };

    this.chart = new Chart(
      this.chartCanvas.nativeElement,
      config
    );
  }

  ngOnDestroy(): void {
    this.chart?.destroy();
  }
}

