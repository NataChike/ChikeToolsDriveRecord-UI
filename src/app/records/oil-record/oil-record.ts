import { Component } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-oil-record',
  imports: [ReactiveFormsModule],
  templateUrl: './oil-record.html',
  styleUrl: './oil-record.css',
})
export class OilRecord {
  oilForm = new FormGroup({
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
    this.oilForm.patchValue({
      date: value
    });
  }

    //登録ボタンが押されたときに実行される
  onSubmit() {
    // TODO: Use EventEmitter with form value
    console.warn(this.oilForm.value);
  }
}
