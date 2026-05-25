import { Injectable, signal } from '@angular/core';
import { Session, createClient } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';

type SessionResult = {
    data: { session: Session | null };
    error: Error | null;
};

@Injectable({
    providedIn: 'root',
})
export class SupabaseService {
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
        this.supabase.auth.onAuthStateChange((_event, session) => {
            if (session) {
                this.authReady.update(v => v + 1);
            }
        });

        this.supabase.auth.getSession().then(({ data }) => {
            if (data.session) {
                this.authReady.update(v => v + 1);
            }
        });
    }

    async waitForInitialize() {
        return;
    }

    async getSession(): Promise<SessionResult> {
        return await this.supabase.auth.getSession();
    }

    async waitForSession(timeoutMs = 1200): Promise<SessionResult> {
        const currentSession = await this.supabase.auth.getSession();
        if (currentSession.data.session) {
            return currentSession;
        }

        return await new Promise<SessionResult>((resolve) => {
            let settled = false;
            let subscription: { unsubscribe: () => void } | null = null;
            let timeoutId: ReturnType<typeof setTimeout>;

            const finish = (result: SessionResult) => {
                if (settled) return;

                settled = true;
                clearTimeout(timeoutId);
                subscription?.unsubscribe();
                resolve(result);
            };

            timeoutId = setTimeout(() => {
                finish(currentSession);
            }, timeoutMs);

            const { data } =
                this.supabase.auth.onAuthStateChange((_event, session) => {
                    if (!session) return;

                    finish({
                        data: { session },
                        error: null,
                    });
                });

            subscription = data.subscription;
        });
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
