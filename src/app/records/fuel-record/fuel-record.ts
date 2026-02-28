import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { FuelRecordService } from '../../services/fuel-record.service';

@Component({
  selector: 'app-fuel-record',
  imports: [ReactiveFormsModule],
  templateUrl: './fuel-record.html',
  styleUrls: [
    './fuel-record.css',
    './../../assets/styles/record.css'
  ]
})
export class FuelRecord {
  private readonly fuelRecordService = inject(FuelRecordService);
  submitted: boolean = false;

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
    this.submitted = true;
    if (this.fuelForm.invalid) {
      return;
    }
    console.warn(this.fuelForm.value);
    const request = {
      amount: Number(this.fuelForm.value.amount),
      fee: Number(this.fuelForm.value.fee),
      date: String(this.fuelForm.value.date)
    };

    this.fuelRecordService.postFuelRecords(request).subscribe({
      next: () => {
        alert('登録が完了しました');
        this.fuelForm.reset();
      },
      error: (err) => {
        console.error(err);
        alert('登録に失敗しました');
      }
    });
  }
}
