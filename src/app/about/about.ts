import { Component } from '@angular/core';

@Component({
    selector: 'app-about',
    imports: [],
    templateUrl: './about.html',
    styleUrl: './about.css',
})
export class About {
    loginUrl =
        'https://chiketools.com/login?redirect=' +
        encodeURIComponent('/drive-history/?auth_callback=1');
}
