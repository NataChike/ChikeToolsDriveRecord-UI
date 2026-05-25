import {
  AfterViewInit,
  Component,
  effect,
  ElementRef,
  inject,
  OnDestroy,
  signal,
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
export class MovementChart implements AfterViewInit, OnDestroy {

  @ViewChild('movementChart')
  private chartCanvas!: ElementRef<HTMLCanvasElement>;

  private movementRecordService = inject(MovementRecordService);

  records: MovementRecordRes[] = [];
  private chart?: Chart;
  private viewInitialized = signal(false);

  constructor() {
    //最初にeffectを登録（常にsignalを監視）
    effect(() => {
      const records = this.movementRecordService.records();
      const viewInitialized = this.viewInitialized();
      if (!viewInitialized || !this.chartCanvas) return;

      if (records.length === 0) {
        this.chart?.destroy();
        this.chart = undefined;
        return;
      }

      this.createChart(records);
    });
  }

  ngAfterViewInit(): void {
    this.viewInitialized.set(true);
  }

  private createChart(records: MovementRecordRes[]) {
    // 既存チャート破棄
    this.chart?.destroy();
    const mileageData = records.map(r => Number(r.mileage ?? 0));
    const afeData = records.map(r => Number(r.afe ?? 0));
    const labels = records.map(r => r.yearMonth ?? r.year_month ?? '');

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
        maintainAspectRatio: false,
        scales: {
          x: {
            type: 'category',
          },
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

