import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Product } from './product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private apiURL = 'http://localhost:8000/api';

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    return this.http.get<{ data: Product[] }>(`${this.apiURL}/products`).pipe(
      map(res => res.data)
    );
  }

  getProduct(id: number): Observable<Product> {
    return this.http.get<{ data: Product }>(`${this.apiURL}/products/${id}`).pipe(
      map(res => res.data)
    );
  }

  createProduct(product: Omit<Product, 'id'>): Observable<Product> {
    return this.http.post<{ data: Product }>(`${this.apiURL}/products`, product).pipe(
      map(res => res.data)
    );
  }

  updateProduct(id: number, product: Partial<Product>): Observable<Product> {
    return this.http.put<{ data: Product }>(`${this.apiURL}/products/${id}`, product).pipe(
      map(res => res.data)
    );
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiURL}/products/${id}`);
  }
}
