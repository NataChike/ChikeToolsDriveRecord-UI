import { Component, AfterViewInit } from '@angular/core';
import { AdService } from '../../services/ad.service';


@Component({
    selector: 'app-ad-inline',
    templateUrl: './ad-inline.html'
})
export class AdInline implements AfterViewInit {

    constructor(private adService: AdService) { }

    ngAfterViewInit() {
        this.adService.loadAd();
    }
}