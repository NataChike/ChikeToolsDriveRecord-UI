import { Component } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-fuel-record',
  imports: [ReactiveFormsModule],
  templateUrl: './fuel-record.html',
  styleUrl: './fuel-record.css',
})
export class FuelRecord {
  fuelForm = new FormGroup({
    amount: new FormControl(''),
    fee: new FormControl(''),
    date: new FormControl('', Validators.required)
  })

  //今日の日付が登録できるボタン
  setToday() {
    const today = new Date();
    const value = today
      .toLocaleString('sv-SE', { timeZone: 'Asia/Tokyo' })
      .replace(' ', 'T')
      .slice(0, 10);
    this.fuelForm.patchValue({
      date: value
    });
  }

  //登録ボタンが押されたときに実行される
  onSubmit() {
    // TODO: Use EventEmitter with form value
    console.warn(this.fuelForm.value);
  }
}
