import { Component, OnInit } from '@angular/core';
import { MapPageTest } from '../map-page-test/map-page-test';

@Component({
    selector: 'app-about',
    imports: [ MapPageTest],
    templateUrl: './about.html',
    styleUrl: './about.css',
})
export class About {
    loginUrl =
        'https://chiketools.com/auth/login?redirect=' +
        encodeURIComponent('/drive-history/');
}