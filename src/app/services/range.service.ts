import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class RangeService {

    from = signal<string | null>(null);
    to = signal<string | null>(null);

    setRange(from: string, to: string) {
        this.from.set(from);
        this.to.set(to);
    }

}