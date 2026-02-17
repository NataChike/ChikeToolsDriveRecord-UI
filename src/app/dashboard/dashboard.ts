import { Component } from '@angular/core';
import { Records } from '../records/records';
import { DriveChart } from '../charts/drive-chart/drive-chart';
import { CostChart } from '../charts/cost-chart/cost-chart';


@Component({
  selector: 'app-dashboard',
  imports: [Records, DriveChart, CostChart],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

}
