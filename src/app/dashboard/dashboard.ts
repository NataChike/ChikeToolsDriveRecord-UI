import { Component, inject } from '@angular/core';
import { Records } from '../records/records';
import { PeriodSelector } from '../selector/period-selector';
import { MatDialog } from '@angular/material/dialog';
import { Summaries } from "../summaries/summaries";
import { Charts } from "../charts/charts";


@Component({
  selector: 'app-dashboard',
  imports: [Records, Summaries, Charts],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private dialog = inject(MatDialog);

  openPeriodSelector() {
    this.dialog.open(PeriodSelector, {
      width: '450px'
    });
  }
}
