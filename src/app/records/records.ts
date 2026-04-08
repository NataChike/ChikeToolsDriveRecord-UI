import { Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MontlyRecord } from './montly-record/montly-record';
import { FuelRecord } from './fuel-record/fuel-record';
import { OilRecord } from './oil-record/oil-record';
import { OtherCostRecord } from './other-cost-record/other-cost-record';
import { PlaceRecord } from './place-record/place-record';

@Component({
  selector: 'app-records',
  imports: [],
  templateUrl: './records.html',
  styleUrl: './records.css',
})
export class Records {
  private dialog = inject(MatDialog);

  openMonthlyRecord() {
    this.dialog.open(MontlyRecord, {
      width: '450px'
    });
  }

  openFuelRecord() {
    this.dialog.open(FuelRecord, {
      width: '450px'
    });
  }

  openOilRecord() {
    this.dialog.open(OilRecord, {
      width: '450px'
    });
  }

  openPlaceRecord(){
    this.dialog.open(PlaceRecord, {
      width: '450px'
    });
  }

  openOtherCostRecord(){
    this.dialog.open(OtherCostRecord, {
      width: '450px'
    });
  }
}
