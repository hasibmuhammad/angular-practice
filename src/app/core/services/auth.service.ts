import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { IAuthResponse, IRegisterRequest, IRegisterResponse, ISignIn } from '../models/auth.model';
import { firstValueFrom, tap } from 'rxjs';
import { Router } from '@angular/router';
import { toast } from 'ngx-sonner';

@Service()
export class AuthService {
  router = inject(Router);
  http = inject(HttpClient);
  baseUrl = environment.databaseUrl;

  private accessToken: string | null = null;
  private refreshing: Promise<string> | null = null;
  private sessionEnding = false;

  get isLoggedIn() {
    return this.accessToken !== null;
  }

  getAccessToken() {
    return this.accessToken;
  }

  clearSession() {
    this.accessToken = null;
  }

  private setSession(accessToken: string) {
    this.accessToken = accessToken;
  }

  signup(payload: IRegisterRequest) {
    return this.http.post<IRegisterResponse>(`${this.baseUrl}/auth/register`, payload);
  }

  signIn(payload: ISignIn) {
    return this.http
      .post<IAuthResponse>(`${this.baseUrl}/auth/login`, payload, { withCredentials: true })
      .pipe(tap((res) => this.setSession(res.accessToken)));
  }

  async initSession(): Promise<void> {
    try {
      await this.refresh();
    } catch {}
  }

  private exclusive<T>(task: () => Promise<T>): Promise<T> {
    return 'locks' in navigator ? navigator.locks.request('auth-refresh', task) : task();
  }

  refresh(): Promise<string> {
    if (!this.refreshing) {
      this.refreshing = this.exclusive(() =>
        firstValueFrom(
          this.http.post<IAuthResponse>(
            `${this.baseUrl}/auth/refresh`,
            {},
            { withCredentials: true },
          ),
        ),
      )
        .then((res) => {
          this.setSession(res.accessToken);
          return res.accessToken;
        })
        .finally(() => (this.refreshing = null));
    }
    return this.refreshing;
  }

  logout() {
    return this.http.post(`${this.baseUrl}/auth/logout`, {}, { withCredentials: true });
  }

  sessionExpired() {
    if (this.sessionEnding) return;
    this.sessionEnding = true;
    this.clearSession();
    toast.error('Your session has expired. Please sign in.');
    this.router.navigate(['/auth/signin']);
  }
}
