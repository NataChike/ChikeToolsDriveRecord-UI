import { Component, AfterViewInit } from '@angular/core';
import { AdService } from '../../services/ad.service';


@Component({
    selector: 'app-ad-header',
    templateUrl: './ad-header.html'
})
export class AdHeader implements AfterViewInit {

    ngAfterViewInit() {
        this.loadAd();
    }

    loadAd() {
        // scriptがまだ読み込まれてなければ追加
        if (!(window as any).adsbyimobileLoaded) {
            const script = document.createElement('script');
            script.src = 'https://imp-adedge.i-mobile.co.jp/script/v1/spot.js?20220104';
            script.async = true;

            script.onload = () => {
                (window as any).adsbyimobileLoaded = true;
                this.pushAd();
            };

            document.body.appendChild(script);
        } else {
            this.pushAd();
        }
    }

    pushAd() {
        (window as any).adsbyimobile = (window as any).adsbyimobile || [];

        (window as any).adsbyimobile.push({
            pid: 84776,
            mid: 592036,
            asid: 1928335,
            type: "banner",
            display: "inline",
            elementid: "im-d20e4fa6c9d84263b4a64e726dee32d8"
        });
    }
}