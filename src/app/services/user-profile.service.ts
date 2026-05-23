import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { SupabaseService } from './supabase.service';
import { UserProfileRes } from '../models/user-profile/user-profile-res.model';

@Injectable({
    providedIn: 'root',
})
export class UserProfileService {
    private apiUrl = "/api/drivehistory/user-profile"
    constructor(
        private http: HttpClient,
    ) { }

    getUserProfile() {
        return this.http.get<UserProfileRes>(
            this.apiUrl
        );
    }
}