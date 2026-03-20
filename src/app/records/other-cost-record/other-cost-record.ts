import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { OtherCostRecordService } from '../../services/other-cost-record.service';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';


@Component({
  selector: 'app-other-cost-record',
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
  ],
  templateUrl: './other-cost-record.html',
    styleUrls: [
    './other-cost-record.css',
    './../../assets/styles/record.css',
    './../../assets/styles/modal.css'
  ]
})
export class OtherCostRecord {
  private readonly otherCostRecordService = inject(OtherCostRecordService);
  private readonly dialogRef = inject(MatDialogRef<OtherCostRecord>);
  submitted: boolean = false;

  otherCostForm = new FormGroup({
    costName: new FormControl('', Validators.required),
    cost: new FormControl('', Validators.required),
    date: new FormControl('', Validators.required)
  })

  //今日の日付が登録できるボタン
  setToday() {
    const today = new Date();
    const value = today
      .toLocaleString('sv-SE', { timeZone: 'Asia/Tokyo' })
      .replace(' ', 'T')
      .slice(0, 10);
    this.otherCostForm.patchValue({
      date: value
    });
  }

  //登録ボタンが押されたときに実行される
  onSubmit() {
    this.submitted = true;
    if (this.otherCostForm.invalid){
      return;
    }
    console.warn(this.otherCostForm.value);
    const request = {
      costName: String(this.otherCostForm.value.costName),
      cost: Number(this.otherCostForm.value.cost),
      date: String(this.otherCostForm.value.date)
    };

    this.otherCostRecordService.postOtherCostRecords(request).subscribe({
      next: () => {
        alert('登録が完了しました');
        this.otherCostForm.reset();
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
