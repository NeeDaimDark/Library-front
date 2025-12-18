import { Injectable, signal, computed, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AuthClient, LoginRequest, RegisterRequest, AuthResponse } from './auth.client';
import { Router } from '@angular/router';
import { tap, catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { APP_CONFIG } from '../constants/app.constants';
import { APP_ROUTES } from '../constants/routes.constants';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private tokenKey = APP_CONFIG.STORAGE_KEYS.AUTH_TOKEN;
  private platformId = inject(PLATFORM_ID);

  private token = signal<string | null>(this.getStoredToken());
  isAuthenticated = computed(() => !!this.token());

  constructor(
    private authClient: AuthClient,
    private router: Router
  ) {}

  login(credentials: LoginRequest) {
    return this.authClient.login(credentials).pipe(
      tap((response: AuthResponse) => {
        const token = response.access_token || response.token;
        if (token) {
          this.setToken(token);
          this.router.navigate([APP_ROUTES.HOME]);
        }
      }),
      catchError((error) => throwError(() => error))
    );
  }

  register(data: RegisterRequest) {
    return this.authClient.register(data).pipe(
      tap((response: AuthResponse) => {
        const token = response.access_token || response.token;
        if (token) {
          this.setToken(token);
          this.router.navigate([APP_ROUTES.HOME]);
        }
      }),
      catchError((error) => throwError(() => error))
    );
  }

  logout() {
    return this.authClient.logout().pipe(
      tap(() => {
        this.removeToken();
        this.router.navigate([APP_ROUTES.LOGIN]);
      }),
      catchError((error) => {
        this.removeToken();
        this.router.navigate([APP_ROUTES.LOGIN]);
        return throwError(() => error);
      })
    );
  }

  private setToken(token: string): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.tokenKey, token);
    }
    this.token.set(token);
  }

  private removeToken(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(this.tokenKey);
    }
    this.token.set(null);
  }

  private getStoredToken(): string | null {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem(this.tokenKey);
    }
    return null;
  }

  getToken(): string | null {
    const storedToken = this.getStoredToken();
    return storedToken || this.token();
  }
}
