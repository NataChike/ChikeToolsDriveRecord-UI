import { Component } from '@angular/core';
import { DriveSummary } from './drive-summary/drive-summary';
import { CostSummary } from './cost-summary/cost-summary';

@Component({
  selector: 'app-summaries',
  imports: [DriveSummary, CostSummary],
  templateUrl: './summaries.html',
  styleUrl: './summaries.css',
})
export class Summaries {

}
