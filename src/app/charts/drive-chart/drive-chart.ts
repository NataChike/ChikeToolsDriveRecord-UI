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

  // ngAfterViewInit(): void {
  //   this.loadData();
  // }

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

    ngAfterViewInit(): void {
    // 🔴 records が変わるたびに実行される
    effect(() => {
      const records = this.monthlyService.records();
      if (records.length) {
        this.updateChart(records);
      }
    });

    this.monthlyService.loadMonthlyRecords();
  }

  private updateChart(records: MonthlyRecord[]) {
    const mileageData = records.map(r => r.mileage);
    const afeData = records.map(r => r.afe);
    const labels = records.map(r => r.yearMonth);

    if (!this.chart) {
      this.createChart(labels, mileageData, afeData);
    } else {
      this.chart.data.labels = labels;
      this.chart.data.datasets[0].data = mileageData;
      this.chart.data.datasets[1].data = afeData;
      this.chart.update(); // ⭐ ここが重要
    }
  }

  private createChart(labels:any, mileageData:any, afeData:any) {

    // const mileageData = this.records.map(r => r.mileage);
    // const afeData = this.records.map(r => r.afe);
    // const labels = this.records.map(r => r.yearMonth);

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

