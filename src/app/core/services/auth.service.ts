import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { IAuthResponse, IRegisterRequest, IRegisterResponse, ISignIn } from '../models/auth.model';
import { tap } from 'rxjs';

@Service()
export class AuthService {
  http = inject(HttpClient);
  baseUrl = environment.databaseUrl;

  private accessToken: string | null = null;

  signup(payload: IRegisterRequest) {
    return this.http.post<IRegisterResponse>(`${this.baseUrl}/auth/register`, payload);
  }
  signIn(payload: ISignIn) {
    return this.http
      .post<IAuthResponse>(`${this.baseUrl}/auth/login`, payload)
      .pipe(tap((res) => this.setSession(res.accessToken)));
  }

  getAccessToken() {
    return this.accessToken;
  }

  private setSession(accessToken: string) {
    this.accessToken = accessToken;
  }
}
