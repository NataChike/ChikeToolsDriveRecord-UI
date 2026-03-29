import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
    selector: 'app-about',
    imports: [],
    templateUrl: './about.html',
    styleUrl: './about.css',
})
export class About implements OnInit {
    constructor(private http: HttpClient, private router: Router) { }
    ngOnInit() {

        this.http.get('/api/drive-record/me', { withCredentials: true })
            .subscribe({
                next: () => this.router.navigate(['/']),
                error: () => { }
            });

    }
    loginUrl =
        'https://chiketools.com/auth/login?redirect=' +
        encodeURIComponent(window.location.pathname);
}