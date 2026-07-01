import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiURL = 'https://api-laravel-jwt.onrender.com/api';

  constructor(private http: HttpClient) {}

  login(payload: LoginPayload): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiURL}/login`, payload).pipe(
      tap(res => {
        localStorage.setItem('token', res.access_token);
        this.me().subscribe(user => {
          localStorage.setItem('role', user.role);
        });
      })
    );
  }

  register(payload: RegisterPayload): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiURL}/register`, payload).pipe(
      tap(res => {
        localStorage.setItem('token', res.access_token);
        this.me().subscribe(user => {
          localStorage.setItem('role', user.role);
        });
      })
    );
  }

  logout(): Observable<any> {
    return this.http.post(`${this.apiURL}/logout`, {}).pipe(
      tap(() => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
      })
    );
  }

  me(): Observable<User> {
    return this.http.get<User>(`${this.apiURL}/me`);
  }

  updateProfile(data: Partial<User>): Observable<any> {
    return this.http.put(`${this.apiURL}/profile`, data); 
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getRole(): string | null {
    return localStorage.getItem('role');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  isAdmin(): boolean {
    return this.getRole() === 'admin';
  }

  getCachedUser():null {
    return null;
  }
}
