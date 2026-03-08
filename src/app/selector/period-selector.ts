import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MonthlyRecordService } from '../services/monthly-record.service';
import { CostRecordService } from '../services/cost-record.service';
import { FuelRecordService } from '../services/fuel-record.service';
import { OilRecordService } from '../services/oil-record.service';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';

@Component({
    selector: 'app-period-selector',
    imports: [
        ReactiveFormsModule,
        MatDialogModule,
    ],
    templateUrl: './period-selector.html',
})
export class PeriodSelector {
    private monthlyRecordService = inject(MonthlyRecordService);
    private fuelRecordService = inject(FuelRecordService);
    private oilRecordService = inject(OilRecordService);
    private dialogRef = inject(MatDialogRef<PeriodSelector>);

    today = new Date();

    // 1年前（12か月前）
    lastYear = new Date(
        this.today.getFullYear(),
        this.today.getMonth() - 12,
        1
    );

    // yyyy-MM を作る関数
    private toYearMonth(date: Date): string {
        return date
            .toLocaleString('sv-SE', { timeZone: 'Asia/Tokyo' })
            .slice(0, 7); // yyyy-MM
    }

    // ⭐ from / to を yyyy-MM で作成
    from = this.toYearMonth(this.lastYear);
    to = this.toYearMonth(this.today);

    // ⭐ Form 初期化（yyyy-MM-01 にする）
    rangeForm = new FormGroup({
        from: new FormControl(this.from),
        to: new FormControl(this.to)
    });

    ngOnInit() {
        // ⭐ 初期値を service に反映
        const { from, to } = this.rangeForm.value;
        this.monthlyRecordService.setRange(from!, to!);
        this.fuelRecordService.setRange(from!, to!);
        this.oilRecordService.setRange(from!, to!);

        // ⭐ Form が変わるたびに signal を更新
        this.rangeForm.valueChanges.subscribe(value => {
            if (!value.from || !value.to) return;
            this.monthlyRecordService.setRange(value.from, value.to);
            this.fuelRecordService.setRange(value.from, value.to);
            this.oilRecordService.setRange(value.from, value.to);
        });
    }

    setRangeMonths(months: number) {

        const today = new Date();

        const fromDate = new Date(
            today.getFullYear(),
            today.getMonth() - months,
            1
        );

        const from = this.toYearMonth(fromDate);
        const to = this.toYearMonth(today);

        this.rangeForm.patchValue({
            from: from,
            to: to
        });

    }

    close() {
        this.dialogRef.close();
    }
}