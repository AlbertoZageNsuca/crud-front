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
  private apiURL = 'http://localhost:8000/api';

  constructor(private http: HttpClient) {}

  login(payload: LoginPayload): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiURL}/login`, payload).pipe(
      tap(res => {
        localStorage.setItem('token', res.access_token);
        // Após login, busca os dados do user e guarda o role
        this.me().subscribe(user => {
          localStorage.setItem('role', user.role);
          localStorage.setItem('user', JSON.stringify(user));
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
          localStorage.setItem('user', JSON.stringify(user));
        });
      })
    );
  }

  logout(): Observable<any> {
    return this.http.post(`${this.apiURL}/logout`, {}).pipe(
      tap(() => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        localStorage.removeItem('user');
      })
    );
  }

  me(): Observable<User> {
    return this.http.get<User>(`${this.apiURL}/me`);
  }

  updateProfile(data: Partial<User>): Observable<any> {
    return this.http.put(`${this.apiURL}/profile`, data).pipe(
      tap((res: any) => {
        if (res.user) {
          localStorage.setItem('user', JSON.stringify(res.user));
          localStorage.setItem('role', res.user.role);
        }
      })
    );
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

  getCachedUser(): User | null {
    const u = localStorage.getItem('user');
    return u ? JSON.parse(u) : null;
  }
}