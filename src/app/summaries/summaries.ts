import { Component } from '@angular/core';
import { MovementSummary } from './movement-summary/movement-summary';
import { CostSummary } from './cost-summary/cost-summary';

@Component({
  selector: 'app-summaries',
  imports: [MovementSummary, CostSummary],
  templateUrl: './summaries.html',
  styleUrl: './summaries.css',
})
export class Summaries {

}
