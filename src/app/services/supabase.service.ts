import { Injectable } from '@angular/core';
import { createClient } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';

@Injectable({
    providedIn: 'root',
})
export class SupabaseService {
    initialized = false;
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
        this.initialize();
        this.supabase.auth.onAuthStateChange(
        (event, session) => {

            console.log(
                'Auth changed:',
                event,
                session
            );
        }
    );
    }

    private async initialize() {
        await this.supabase.auth.getSession();
        this.initialized = true;
    }

    async waitForInitialize() {
        while (!this.initialized) {
            await new Promise(resolve =>
                setTimeout(resolve, 50)
            );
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