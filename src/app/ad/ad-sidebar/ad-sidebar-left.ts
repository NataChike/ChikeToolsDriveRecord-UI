import { Component, AfterViewInit } from '@angular/core';
import { AdService } from '../../services/ad.service';


@Component({
    selector: 'app-ad-sidebar-left',
    templateUrl: './ad-sidebar-left.html'
})
export class AdSidebarLeft implements AfterViewInit {

    constructor(private adService: AdService) { }

    ngAfterViewInit() {
        this.adService.loadAd();
    }
}