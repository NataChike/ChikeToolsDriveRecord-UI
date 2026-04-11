import { Component, inject, OnInit } from '@angular/core';
import { Records } from '../records/records';
import { PeriodSelector } from '../selector/period-selector';
import { MatDialog } from '@angular/material/dialog';
import { Summaries } from "../summaries/summaries";
import { Charts } from "../charts/charts";
import { RangeService } from '../services/range.service';
import { MapPage } from '../map-page/map-page';
import { AdInline } from '../ad/ad-inline/ad-inline';
import { AdSidebarLeft } from '../ad/ad-sidebar/ad-sidebar-left';
import { AdSidebarRight } from '../ad/ad-sidebar/ad-sidebar-right';


@Component({
  selector: 'app-dashboard',
  imports: [Records, Summaries, Charts, MapPage, AdInline],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private dialog = inject(MatDialog);
  private rangeService = inject(RangeService);
  ngOnInit() {
    const today = new Date();
    const lastYear = new Date(today.getFullYear(), today.getMonth() - 12, 1);
    const from = lastYear
      .toLocaleString('sv-SE', { timeZone: 'Asia/Tokyo' })
      .slice(0, 7);

    const to = today
      .toLocaleString('sv-SE', { timeZone: 'Asia/Tokyo' })
      .slice(0, 7);

    this.rangeService.setRange(from, to);
  }

  openPeriodSelector() {
    this.dialog.open(PeriodSelector, {
      width: '450px'
    });
  }
}
