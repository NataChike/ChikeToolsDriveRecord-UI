import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class RangeService {

    from = signal<string | null>(null);
    to = signal<string | null>(null);

    /**
     * 取得するデータの期間をセットする
     * @param from 
     * @param to 
     */
    setRange(from: string, to: string) {
        this.from.set(from);
        this.to.set(to);
    }

}