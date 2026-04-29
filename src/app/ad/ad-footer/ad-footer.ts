import { Component, AfterViewInit } from '@angular/core';


@Component({
    selector: 'app-ad-footer',
    templateUrl: './ad-footer.html'
})
export class AdFooter implements AfterViewInit {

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
            mid: 592090,
            asid: 1929823,
            type: "banner",
            display: "inline",
            elementid: "im-4f15193b0017440793190cd54b106966"
        });
    }
}