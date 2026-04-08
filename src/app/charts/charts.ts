import { Component } from '@angular/core';
import { MovementChart } from './movement-chart/movement-chart';
import { CostChart } from './cost-chart/cost-chart';

@Component({
  selector: 'app-charts',
  imports: [MovementChart, CostChart],
  templateUrl: './charts.html',
  styleUrl: './charts.css',
})
export class Charts {

}
