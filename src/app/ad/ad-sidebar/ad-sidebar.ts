import { Component, AfterViewInit } from '@angular/core';
import { AdService } from '../../services/ad.service';


@Component({
    selector: 'app-ad-sidebar',
    templateUrl: './ad-sidebar.html'
})
export class AdSidebar implements AfterViewInit {

    constructor(private adService: AdService) { }

    ngAfterViewInit() {
        this.adService.loadAd();
    }
}