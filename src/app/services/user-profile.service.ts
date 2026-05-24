import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { UserProfileRes } from '../models/user-profile/user-profile-res.model';
import { SupabaseService } from './supabase.service';

@Injectable({
    providedIn: 'root',
})
export class UserProfileService {
    private apiUrl = '/api/drivehistory/user-profile';
    // state
    private _userProfile = signal<UserProfileRes | null>(null);
    // readonly公開
    userProfile = this._userProfile.asReadonly();
    constructor(
        private http: HttpClient,
        private supabaseService: SupabaseService,
    ) {
        this.initialize();
    }

    /**
     * Supabase auth同期
     */
    private async initialize() {
        // 初期session確認
        const {
            data: { session }
        } = await this.supabaseService.getSession();
        if (session) {
            this.loadProfile();
        }
        // auth状態監視
        this.supabaseService.supabase.auth.onAuthStateChange(
            async (_event, session) => {
                if (!session) {
                    this._userProfile.set(null);
                    return;
                }
                await this.loadProfile();
            }
        );
    }

    /**
     * profile取得
     */
    async loadProfile() {
        this.http.get<UserProfileRes>(
            this.apiUrl
        ).subscribe({
            next: (profile) => {
                this._userProfile.set(profile);
            },
            error: () => {
                this._userProfile.set(null);
            }
        });
    }

    /**
     * logout時など
     */
    clear() {
        this._userProfile.set(null);
    }
}