import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_ENDPOINTS, getApiUrl } from '../constants/api.constants';

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  access_token?: string;
  token?: string;
  token_type?: string;
  message?: string;
  user?: any;
}

@Injectable({
  providedIn: 'root'
})
export class AuthClient {
  constructor(private http: HttpClient) {}

  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      getApiUrl(API_ENDPOINTS.AUTH.LOGIN),
      credentials
    );
  }

  register(data: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      getApiUrl(API_ENDPOINTS.AUTH.REGISTER),
      data
    );
  }

  logout(): Observable<any> {
    return this.http.post<any>(
      getApiUrl(API_ENDPOINTS.AUTH.LOGOUT),
      {}
    );
  }
}