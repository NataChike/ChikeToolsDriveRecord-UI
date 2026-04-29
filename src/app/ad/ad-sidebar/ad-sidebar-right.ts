import { Component, AfterViewInit } from '@angular/core';

@Component({
    selector: 'app-ad-sidebar-right',
    templateUrl: './ad-sidebar-right.html'
})
export class AdSidebarRight implements AfterViewInit {

    ngAfterViewInit() {
        this.loadAd();
    }

    loadAd() {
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
            asid: 1929819,
            type: "banner",
            display: "inline",
            elementid: "im-b5c3cb06605645fab3689c322c641b50"
        });
    }
}