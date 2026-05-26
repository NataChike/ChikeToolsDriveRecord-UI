import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { OilRecordService } from '../../services/oil-record.service';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-oil-record',
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
  ],
  templateUrl: './oil-record.html',
  styleUrls: [
    './oil-record.css',
    './../../assets/styles/record.css',
    './../../assets/styles/modal.css'
  ]
})
export class OilRecord {
  private readonly oilRecordService = inject(OilRecordService);
  private readonly dialogRef = inject(MatDialogRef<OilRecord>);
  submitted: boolean = false;

  oilForm = new FormGroup({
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
    this.oilForm.patchValue({
      date: value
    });
  }

  //登録ボタンが押されたときに実行される
  onSubmit() {
    this.submitted = true;
    if (this.oilForm.invalid) {
      return;
    }
    console.warn(this.oilForm.value);
    const request = {
      fee: Number(this.oilForm.value.fee),
      date: String(this.oilForm.value.date)
    };

    this.oilRecordService.postOilRecords(request).subscribe({
      next: () => {
        alert('登録が完了しました');
        this.oilForm.reset();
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
