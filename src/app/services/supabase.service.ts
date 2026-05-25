import { Injectable, signal } from '@angular/core';
import { createClient } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';

@Injectable({
    providedIn: 'root',
})
export class SupabaseService {
    private initialized = false;
    private initializePromise: Promise<void>;
    authReady = signal(0);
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
        this.supabase.auth.onAuthStateChange((_event, session) => {
            if (session) {
                this.authReady.update(v => v + 1);
            }
        });
    }

    private async initialize() {
        try {
            const session = await this.withTimeout(
                this.supabase.auth.getSession(),
                1500
            );
            if (session.data.session) {
                this.authReady.update(v => v + 1);
            }
        } catch {
            // Auth state will be picked up by onAuthStateChange or a later getSession call.
        } finally {
            this.initialized = true;
        }
    }

    async waitForInitialize() {
        if (!this.initialized) {
            await this.initializePromise;
        }
    }

    private withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
        return Promise.race([
            promise,
            new Promise<T>((_, reject) =>
                setTimeout(() => reject(new Error('Supabase auth callback timed out')), timeoutMs)
            ),
        ]);
    }

    async getSession() {
        await this.waitForInitialize();
        try {
            return await this.withTimeout(
                this.supabase.auth.getSession(),
                1500
            );
        } catch {
            return {
                data: { session: null },
                error: null,
            };
        }
    }

    async waitForSession(timeoutMs = 3000) {
        await this.waitForInitialize();

        const startedAt = Date.now();
        let lastSession;
        try {
            lastSession = await this.withTimeout(
                this.supabase.auth.getSession(),
                800
            );
        } catch {
            lastSession = {
                data: { session: null },
                error: null,
            };
        }
        if (lastSession.data.session) {
            return lastSession;
        }

        while (Date.now() - startedAt < timeoutMs) {
            try {
                lastSession = await this.withTimeout(
                    this.supabase.auth.getSession(),
                    800
                );
                if (lastSession.data.session) {
                    return lastSession;
                }
            } catch {
                // Try again until the guard timeout elapses.
            }

            await new Promise(resolve => setTimeout(resolve, 100));
        }

        return lastSession;
    }

    async getUser() {
        await this.waitForInitialize();
        return await this.supabase.auth.getUser();
    }

    async getAccessToken(): Promise<string | null> {
        await this.waitForInitialize();
        try {
            const {
                data: { session },
            } = await this.withTimeout(
                this.supabase.auth.getSession(),
                1500
            );

            return session?.access_token ?? null;
        } catch {
            return null;
        }
    }

    async signOut() {
        return await this.supabase.auth.signOut();
    }
}
