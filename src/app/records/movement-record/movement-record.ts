import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MovementRecordService } from '../../services/movement-record.service';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MovementRecordReq } from '../../models/movement-record/movement-record-req.model';

@Component({
  selector: 'app-montly-record',
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
  ],
  templateUrl: './movement-record.html',
  styleUrls: [
    './movement-record.css',
    './../../assets/styles/record.css',
    './../../assets/styles/modal.css'
  ]
})
export class MovementRecord {
  private readonly movementRecordService = inject(MovementRecordService);
  private readonly dialogRef = inject(MatDialogRef<MovementRecordReq>);
  submitted: boolean = false;

  movementForm = new FormGroup({
    mileage: new FormControl('', Validators.required),
    afe: new FormControl('', Validators.required),
    year_month: new FormControl('', Validators.required)
  }
  );

  //先月の日付が登録できるボタン
  setLastMonth() {
    const today = new Date();
    const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1);
    const value = lastMonth
      .toLocaleString('sv-SE', { timeZone: 'Asia/Tokyo' })
      .replace(' ', 'T')
      .slice(0, 7);
    this.movementForm.patchValue({
      year_month: value
    });
  }



  //登録ボタンが押されたときに実行される
  onSubmit() {
    this.submitted = true;
    if (this.movementForm.invalid) {
      return;
    }
    const request = {
      mileage: Number(this.movementForm.value.mileage),
      afe: Number(this.movementForm.value.afe),
      year_month: String(this.movementForm.value.year_month)
    };

    this.movementRecordService.postMovementRecords(request).subscribe({
      next: () => {
        alert('登録が完了しました');
        this.movementForm.reset();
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
