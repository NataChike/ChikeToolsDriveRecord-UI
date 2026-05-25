import {
  Component,
  effect,
  ElementRef,
  inject,
  OnDestroy,
  ViewChild,
} from '@angular/core';
import { ChartConfiguration, Chart, registerables } from 'chart.js';
import { CostRecordService } from '../../services/cost-record.service';
import { CostRecordRes } from '../../models/cost-record/cost-record-res.model';
Chart.register(...registerables);

@Component({
  selector: 'app-cost-chart',
  imports: [],
  templateUrl: './cost-chart.html',
  styleUrl: './cost-chart.css',
})
export class CostChart implements OnDestroy {
  // HTMLからエレメントを取得
  @ViewChild('CostChart')
  private chartCanvas!: ElementRef<HTMLCanvasElement>;

  private costRecordService = inject(CostRecordService);

  records: CostRecordRes[] = [];
  private chart?: Chart;

  constructor() {
    //最初にeffectを登録（常にsignalを監視）
    effect(() => {
      const records = this.costRecordService.records();
      if (!this.chartCanvas || records.length === 0) return;

      this.createChart(records);
    });
  }

  private createChart(records: CostRecordRes[]) {
    // 既存チャート破棄
    this.chart?.destroy();
    const fuelAmountData = records.map(r => r.fuelAmount);
    const fuelFeeData: number[] = records.map(r => r.fuelFee);
    const oilFeeData: number[] = records.map(r => r.oilFee);
    const labels: string[] = records.map(r => r.year_month);
    const otherCost: Record<string, number>[] = records.map(r => r.otherCost);
    const otherCostKeys = [...new Set(otherCost.flatMap(o => Object.keys(o)))];

    const config: ChartConfiguration = {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'ガソリン代',
            data: fuelFeeData,
          },
          {
            label: 'オイル代',
            data: oilFeeData,
          },
          ...otherCostKeys.map(key => ({
            label: key,
            data: otherCost.map(o => o[key] ?? 0)
          }))
        ],
      },
      options: {
        responsive: true,
        scales: {
          x: {
            stacked: true,
            offset: true
          },
          y: {
            stacked: true,
            beginAtZero: true,
            title: {
              display: true,
              text: '金額（円）'
            }
          }
        }
      }
    }


    this.chart = new Chart(
      this.chartCanvas.nativeElement,
      config
    );
  }

  ngOnDestroy(): void {
    this.chart?.destroy();
  }
}
