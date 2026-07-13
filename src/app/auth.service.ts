import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, switchMap, tap, shareReplay } from 'rxjs';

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

  private userSubject = new BehaviorSubject<User | null>(null);
  user$ = this.userSubject.asObservable();

  constructor(private http: HttpClient) {
    if (this.isLoggedIn()) {
      this.fetchMe().subscribe();
    }
  }

  login(payload: LoginPayload): Observable<User> {
    return this.http.post<AuthResponse>(`${this.apiURL}/login`, payload).pipe(
      switchMap(res => {
        localStorage.setItem('token', res.access_token);
        return this.fetchMe();
      })
    );
  }

  register(payload: RegisterPayload): Observable<User> {
    return this.http.post<AuthResponse>(`${this.apiURL}/register`, payload).pipe(
      switchMap(res => {
        localStorage.setItem('token', res.access_token);
        return this.fetchMe();
      })
    );
  }

  logout(): Observable<any> {
    return this.http.post(`${this.apiURL}/logout`, {}).pipe(
      tap(() => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        this.userSubject.next(null);
      })
    );
  }

  me(): Observable<User> {
    const cached = this.userSubject.value;
    if (cached) {
      return new Observable<User>(sub => { sub.next(cached); sub.complete(); });
    }
    return this.fetchMe();
  }

  fetchMe(): Observable<User> {
    return this.http.get<User>(`${this.apiURL}/me`).pipe(
      tap(user => {
        localStorage.setItem('role', user.role);
        this.userSubject.next(user);
      }),
      shareReplay(1)
    );
  }

  updateProfile(data: Partial<User>): Observable<User> {
    return this.http.put<User>(`${this.apiURL}/profile`, data).pipe(
      tap(user => this.userSubject.next(user))
    );
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getRole(): string | null {
    return this.userSubject.value?.role ?? localStorage.getItem('role');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  isAdmin(): boolean {
    return this.getRole() === 'admin';
  }
}
