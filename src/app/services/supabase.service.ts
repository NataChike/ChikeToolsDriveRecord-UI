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
                detectSessionInUrl: false,
            },
        });
    constructor() {
        this.initializePromise = this.initialize();
    }

    private async initialize() {
        await this.exchangeCodeForSession();
        await this.supabase.auth.getSession();
        this.initialized = true;
    }

    async waitForInitialize() {
        if (!this.initialized) {
            await this.initializePromise;
        }
    }

    private async exchangeCodeForSession() {
        const url = new URL(window.location.href);
        const code = url.searchParams.get('code');
        const hashParams = new URLSearchParams(url.hash.replace(/^#/, ''));
        const accessToken = hashParams.get('access_token');
        const refreshToken = hashParams.get('refresh_token');

        if (code) {
            await this.supabase.auth.exchangeCodeForSession(code);
            url.searchParams.delete('code');
        }

        if (accessToken && refreshToken) {
            await this.supabase.auth.setSession({
                access_token: accessToken,
                refresh_token: refreshToken,
            });
            url.hash = '';
        }

        if (!code && !accessToken) return;

        window.history.replaceState(
            window.history.state,
            document.title,
            `${url.pathname}${url.search}${url.hash}`
        );
    }

    async getSession() {
        await this.waitForInitialize();
        return await this.supabase.auth.getSession();
    }

    async waitForSession(timeoutMs = 5000) {
        await this.waitForInitialize();

        const startedAt = Date.now();
        while (Date.now() - startedAt < timeoutMs) {
            const session = await this.supabase.auth.getSession();
            if (session.data.session) {
                return session;
            }

            await new Promise(resolve => setTimeout(resolve, 100));
        }

        return await this.supabase.auth.getSession();
    }

    async getUser() {
        await this.waitForInitialize();
        return await this.supabase.auth.getUser();
    }

    async getAccessToken(): Promise<string | null> {
        await this.waitForInitialize();
        const {
            data: { session },
        } = await this.supabase.auth.getSession();

        return session?.access_token ?? null;
    }

    async signOut() {
        return await this.supabase.auth.signOut();
    }
}
