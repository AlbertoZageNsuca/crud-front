import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map, tap } from 'rxjs';
import { Product } from './product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private apiURL = 'https://api-laravel-jwt.onrender.com/api';

  private productsSubject = new BehaviorSubject<Product[]>([]);
  products$ = this.productsSubject.asObservable();

  private trashedSubject = new BehaviorSubject<Product[]>([]);
  trashed$ = this.trashedSubject.asObservable();

  constructor(private http: HttpClient) {}

  fetchProducts(): void {
    this.http.get<{ data: Product[] }>(`${this.apiURL}/products`).pipe(
      map(res => res.data)
    ).subscribe(data => this.productsSubject.next(data));
  }

  fetchTrashed(): void {
    this.http.get<{ data: Product[] }>(`${this.apiURL}/products/trashed`).pipe(
      map(res => res.data)
    ).subscribe(data => this.trashedSubject.next(data));
  }

  getProducts(): Observable<Product[]> {
    return this.http.get<{ data: Product[] }>(`${this.apiURL}/products`).pipe(
      map(res => res.data),
      tap(data => this.productsSubject.next(data))
    );
  }

  getProduct(id: number): Observable<Product> {
    return this.http.get<{ data: Product }>(`${this.apiURL}/products/${id}`).pipe(
      map(res => res.data)
    );
  }

  createProduct(product: Omit<Product, 'id'>): Observable<Product> {
    return this.http.post<{ data: Product }>(`${this.apiURL}/products`, product).pipe(
      map(res => res.data),
      tap(() => this.fetchProducts())
    );
  }

  updateProduct(id: number, product: Partial<Product>): Observable<Product> {
    return this.http.put<{ data: Product }>(`${this.apiURL}/products/${id}`, product).pipe(
      map(res => res.data),
      tap(() => this.fetchProducts())
    );
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiURL}/products/${id}`).pipe(
      tap(() => {
        this.fetchProducts();
        this.fetchTrashed();
      })
    );
  }

  restoreProduct(id: number): Observable<any> {
    return this.http.patch(`${this.apiURL}/products/${id}/restore`, {}).pipe(
      tap(() => {
        this.fetchProducts();
        this.fetchTrashed();
      })
    );
  }

  forceDeleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiURL}/products/${id}/force`).pipe(
      tap(() => this.fetchTrashed())
    );
  }
}