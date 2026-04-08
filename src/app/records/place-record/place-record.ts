import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { PlaceRecordService } from '../../services/place-record.service';

@Component({
  selector: 'app-place-record',
  imports: [
    ReactiveFormsModule,
    MatDialogModule
  ],
  templateUrl: './place-record.html',
  styleUrls: [
    './place-record.css',
    './../../assets/styles/record.css',
    './../../assets/styles/modal.css'
  ]
})
export class PlaceRecord {

  private readonly placeRecordService = inject(PlaceRecordService);
  private readonly dialogRef = inject(MatDialogRef<PlaceRecord>);

  submitted = false;

  placeForm = new FormGroup({
    name: new FormControl('', Validators.required),
    address: new FormControl('', Validators.required),
    date: new FormControl('', Validators.required)
  });

  // 今日の日付
  setToday() {

    const today = new Date();

    const value = today
      .toLocaleString('sv-SE', { timeZone: 'Asia/Tokyo' })
      .replace(' ', 'T')
      .slice(0, 10);

    this.placeForm.patchValue({
      date: value
    });

  }

  // 登録
  onSubmit() {

    this.submitted = true;

    if (this.placeForm.invalid) {
      return;
    }

    const v = this.placeForm.value;

    this.placeRecordService
      .createPlaceRecordFromAddress(
        String(v.name),
        String(v.address),
        String(v.date)
      )
      .subscribe({

        next: () => {

          alert("訪問場所を登録しました");

          this.placeForm.reset();

          // モーダル閉じる
          this.dialogRef.close(true);

        },

        error: (err) => {

          console.error(err);

          alert("登録に失敗しました");

        }

      });

  }

  // 閉じる
  close() {

    this.dialogRef.close();

  }

}