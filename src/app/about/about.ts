import { Component } from '@angular/core';

@Component({
    selector: 'app-about',
    imports: [],
    templateUrl: './about.html',
    styleUrl: './about.css',
})
export class About {
    loginUrl =
        'https://chiketools.com/auth/login?redirect=' +
        encodeURIComponent(window.location.pathname);
}