import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { FuelRecordService } from '../../services/fuel-record.service';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-fuel-record',
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
  ],
  templateUrl: './fuel-record.html',
  styleUrls: [
    './fuel-record.css',
    './../../assets/styles/record.css',
    './../../assets/styles/modal.css'
  ]
})
export class FuelRecord {
  private readonly fuelRecordService = inject(FuelRecordService);
  private readonly dialogRef = inject(MatDialogRef<FuelRecord>);
  submitted: boolean = false;

  fuelForm = new FormGroup({
    amount: new FormControl(''),
    fee: new FormControl('', Validators.required),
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
        this.dialogRef.close(true);
      },
      error: (err) => {
        console.error(err);
        alert('登録に失敗しました');
      }
    });
  }

  //閉じるボタンが実行されたとき
  close() {
    this.dialogRef.close();
  }
}
