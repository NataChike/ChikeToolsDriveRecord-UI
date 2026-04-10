import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class AdService {

    loadAd() {
        setTimeout(() => {
            (window as any).adsbyimobile = (window as any).adsbyimobile || [];
        }, 300);
    }

}