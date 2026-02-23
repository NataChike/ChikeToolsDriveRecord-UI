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

  ngAfterViewInit(): void {
    // 初回ロード
    this.monthlyService.getMonthlyRecords().subscribe();

    // ⭐ records が変わったら自動実行
    effect(() => {
      const records = this.monthlyService.records();
      if (records.length === 0) return;

      this.updateChart(records);
    });
  }

  private updateChart(records: any[]) {
    // 既存チャート破棄
    this.chart?.destroy();

    const config: ChartConfiguration = {
      type: 'line',
      data: {
        labels: records.map(r => r.yearMonth),
        datasets: [
          {
            label: '走行距離',
            data: records.map(r => r.mileage),
            yAxisID: 'mileageY',
          },
          {
            label: '平均燃費',
            data: records.map(r => r.afe),
            yAxisID: 'afeY',
          },
        ],
      },
      options: {
        responsive: true,
        scales: {
          mileageY: {
            type: 'linear',
            position: 'left',
            title: { display: true, text: 'km' },
          },
          afeY: {
            type: 'linear',
            position: 'right',
            title: { display: true, text: 'km/L' },
            grid: { drawOnChartArea: false },
          },
        },
      },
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

