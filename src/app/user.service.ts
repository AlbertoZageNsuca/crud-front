import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Product } from './products/product';

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private apiURL = 'https://api-laravel-jwt.onrender.com/api';

  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiURL}/users`);
  }

  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.apiURL}/users/${id}`);
  }

  getUserProducts(id: number): Observable<Product[]> {
    return this.http.get<{ data: Product[] }>(`${this.apiURL}/users/${id}/products`).pipe(
      map(res => res.data)
    );
  }

  updateRole(id: number, role: string): Observable<any> {
    return this.http.put(`${this.apiURL}/users/${id}/role`, { role });
  }
}
