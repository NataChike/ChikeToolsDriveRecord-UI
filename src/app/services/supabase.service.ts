import { Injectable } from '@angular/core';
import { createClient } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';

@Injectable({
    providedIn: 'root',
})
export class SupabaseService {
    private initialized = false;
    private initializePromise: Promise<void>;
    supabase = createClient(
        environment.VITE_SUPABASE_URL,
        environment.VITE_SUPABASE_ANON_KEY,
        {
            auth: {
                persistSession: true,
                autoRefreshToken: true,
                detectSessionInUrl: true,
            },
        });
    constructor() {
        this.initializePromise = this.initialize();
    }

    private async initialize() {
        await new Promise<void>((resolve) => {
            let resolved = false;
            const { data } =
                this.supabase.auth.onAuthStateChange((event) => {
                    if (event === 'INITIAL_SESSION' || event === 'SIGNED_IN') {
                        if (resolved) return;
                        resolved = true;
                        setTimeout(() => data.subscription.unsubscribe(), 0);
                        resolve();
                    }
                });
        });

        await this.supabase.auth.getSession();
        this.initialized = true;
    }

    async waitForInitialize() {
        if (!this.initialized) {
            await this.initializePromise;
        }
    }
    async getSession() {
        return await this.supabase.auth.getSession();
    }

    async getUser() {
        return await this.supabase.auth.getUser();
    }

    async getAccessToken(): Promise<string | null> {
        const {
            data: { session },
        } = await this.supabase.auth.getSession();

        return session?.access_token ?? null;
    }

    async signOut() {
        return await this.supabase.auth.signOut();
    }
}
