import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
} from '@angular/core';
import { ChartConfiguration, Chart, registerables } from 'chart.js';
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

  // Chart型の変数を初期化
  private chart?: Chart;
  //DOMが完全に読み込まれたら以下を実行
  ngAfterViewInit(): void {
    //グラフの設定
    const config: ChartConfiguration = {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [
          {
            label: 'ガソリン代',
            data: [4283, 21922, 18194, 0, 0, 0, 0, 0, 0, 0, 0, 0],
          },
          {
            label: 'オイル代',
            data: [4480, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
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
