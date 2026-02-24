import {
  AfterViewInit,
  Component,
  effect,
  ElementRef,
  inject,
  OnDestroy,
  ViewChild,
} from '@angular/core';
import { ChartConfiguration, Chart, registerables } from 'chart.js';
import { CostRecord, CostRecordService } from '../../services/cost-record.service';
Chart.register(...registerables);

@Component({
  selector: 'app-cost-chart',
  imports: [],
  templateUrl: './cost-chart.html',
  styleUrl: './cost-chart.css',
})
export class CostChart implements AfterViewInit, OnDestroy {
  // HTMLからエレメントを取得
  @ViewChild('CostChart')
  private chartCanvas!: ElementRef<HTMLCanvasElement>;

  private costRecordService = inject(CostRecordService);

  records: CostRecord[] = [];
  private chart?: Chart;

    constructor() {
    //最初にeffectを登録（常にsignalを監視）
    effect(() => {
      const records = this.costRecordService.records();
      if (!this.chartCanvas || records.length === 0) return;

      this.createChart(records);
    });
  }

    ngAfterViewInit(): void {
    //画面が完全に描画されたらsignalを更新
    this.costRecordService.loadMonthlyRecords().subscribe();
  }
  //DOMが完全に読み込まれたら以下を実行
  private createChart(records: CostRecord[]) {
    // 既存チャート破棄
    this.chart?.destroy();
    const fuelAmountData = records.map(r => r.fuelAmount);
    const fuelFeeData = records.map(r => r.fuelFee);
    const oilFeeData = records.map(r => r.oilFee);
    const labels = records.map(r => r.yearMonth);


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
          }
        ],
      },
      options: {
        responsive: true,
        scales: {
          x: {
            stacked: true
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
