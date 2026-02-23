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
import { MonthlyRecord, MonthlyRecordService } from '../../services/monthly-record.service';
Chart.register(...registerables);

@Component({
  selector: 'app-drive-chart',
  imports: [],
  templateUrl: './drive-chart.html',
  styleUrl: './drive-chart.css',
})
export class DriveChart implements AfterViewInit, OnDestroy {

  @ViewChild('driveChart')
  private chartCanvas!: ElementRef<HTMLCanvasElement>;

  private monthlyService = inject(MonthlyRecordService);

  records: MonthlyRecord[] = [];
  private chart?: Chart;

  constructor() {
    //最初にeffectを登録（常にsignalを監視）
    effect(() => {
      const records = this.monthlyService.records();
      if (!this.chartCanvas || records.length === 0) return;

      this.createChart(records);
    });
  }

  ngAfterViewInit(): void {
    //画面が完全に描画されたらsignalを更新
    this.monthlyService.loadMonthlyRecords().subscribe();
  }

  // private loadData() {
  //   this.monthlyService.getMonthlyRecords().subscribe({
  //     next: (data: MonthlyRecord[]) => {
  //       console.log(data)
  //       this.records = data;
  //       this.createChart(); // ← データ取得後にグラフ作成
  //     },
  //     error: (err) => console.error('取得エラー', err)
  //   });
  // }

  private createChart(records: MonthlyRecord[]) {
    // 既存チャート破棄
    this.chart?.destroy();
    const mileageData = records.map(r => r.mileage);
    const afeData = records.map(r => r.afe);
    const labels = records.map(r => r.yearMonth);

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

