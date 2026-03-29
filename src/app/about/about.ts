import { Component, OnInit } from '@angular/core';

@Component({
    selector: 'app-about',
    imports: [],
    templateUrl: './about.html',
    styleUrl: './about.css',
})
export class About {
    loginUrl =
        'https://chiketools.com/auth/login?redirect=' +
        encodeURIComponent('/drive-history/dashboard');
}