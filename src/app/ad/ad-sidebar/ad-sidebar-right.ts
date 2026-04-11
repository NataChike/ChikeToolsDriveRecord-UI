import { Component, AfterViewInit } from '@angular/core';
import { AdService } from '../../services/ad.service';


@Component({
    selector: 'app-ad-sidebar-right',
    templateUrl: './ad-sidebar-right.html'
})
export class AdSidebarRight implements AfterViewInit {

    constructor(private adService: AdService) { }

    ngAfterViewInit() {
        this.adService.loadAd();
    }
}