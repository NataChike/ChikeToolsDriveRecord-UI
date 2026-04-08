import { Component } from '@angular/core';
import { DriveChart } from './movement-chart/movement-chart';
import { CostChart } from './cost-chart/cost-chart';

@Component({
  selector: 'app-charts',
  imports: [DriveChart, CostChart],
  templateUrl: './charts.html',
  styleUrl: './charts.css',
})
export class Charts {

}
