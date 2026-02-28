import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MonthlyRecordService } from '../../services/monthly-record.service';

@Component({
  selector: 'app-montly-record',
  imports: [ReactiveFormsModule],
  templateUrl: './montly-record.html',
  styleUrls: [
    './montly-record.css',
    './../../assets/styles/record.css'
  ]
})
export class MontlyRecord {

  private readonly monthlyRecordService = inject(MonthlyRecordService);
  submitted: boolean = false;

  monthlyForm = new FormGroup({
    mileage: new FormControl(''),
    afe: new FormControl(''),
    yearMonth: new FormControl('', Validators.required)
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
    this.monthlyForm.patchValue({
      yearMonth: value
    });
  }



  //登録ボタンが押されたときに実行される
  onSubmit() {
    this.submitted = true;
    if (this.monthlyForm.invalid) {
      return;
    }
    const request = {
      mileage: Number(this.monthlyForm.value.mileage),
      afe: Number(this.monthlyForm.value.afe),
      yearMonth: String(this.monthlyForm.value.yearMonth)
    };

    this.monthlyRecordService.postMonthlyRecords(request).subscribe({
      next: () => {
        alert('登録が完了しました');
        this.monthlyForm.reset();
      },
      error: (err) => {
        console.error(err);
        alert('登録に失敗しました');
      }
    });
  }
}
