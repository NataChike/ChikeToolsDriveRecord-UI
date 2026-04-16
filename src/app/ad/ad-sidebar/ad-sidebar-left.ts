import { Component, AfterViewInit } from '@angular/core';

@Component({
    selector: 'app-ad-sidebar-left',
    templateUrl: './ad-sidebar-left.html'
})
export class AdSidebarLeft implements AfterViewInit {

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
            asid: 1928367,
            type: "banner",
            display: "inline",
            elementid: "im-f3d4f04f0aef4da2a5a129e038c86895"
        });
    }
}