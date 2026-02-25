import { Component } from '@angular/core';
import { DriveChart } from './drive-chart/drive-chart';
import { CostChart } from './cost-chart/cost-chart';
import { PeriodSelector } from '../selector/period-selector';

@Component({
  selector: 'app-charts',
  imports: [DriveChart, CostChart, PeriodSelector],
  templateUrl: './charts.html',
  styleUrl: './charts.css',
})
export class Charts {

}
