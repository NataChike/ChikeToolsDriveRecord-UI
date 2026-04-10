import { Component, AfterViewInit } from '@angular/core';
import { AdService } from '../../services/ad.service';


@Component({
    selector: 'app-ad-header',
    templateUrl: './ad-header.html'
})
export class AdHeader implements AfterViewInit {

    constructor(private adService: AdService) { }

    ngAfterViewInit() {
        this.adService.loadAd();
    }
}