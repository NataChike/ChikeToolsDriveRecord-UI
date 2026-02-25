import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MonthlyRecordService } from '../services/monthly-record.service';

@Component({
    selector: 'app-drive-chart',
    standalone: true,
    imports: [ReactiveFormsModule],
    templateUrl: './drive-chart.html',
})
export class DriveChartComponent {
    private fb = inject(FormBuilder);
    private monthlyService = inject(MonthlyRecordService);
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
        from: new FormControl(`${this.from}-01`),
        to: new FormControl(`${this.to}-01`)
    });

    ngOnInit() {
        // ⭐ 初期値を service に反映
        const { from, to } = this.rangeForm.value;
        this.monthlyService.setRange(from!, to!);

        // ⭐ Form が変わるたびに signal を更新
        this.rangeForm.valueChanges.subscribe(value => {
            if (!value.from || !value.to) return;
            this.monthlyService.setRange(value.from, value.to);
        });
    }
}