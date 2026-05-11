import { CommonModule, CurrencyPipe, AsyncPipe } from '@angular/common';
import { ProductService } from '../product-service';
import { Product } from '../product';
import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-trashed',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, AsyncPipe],
  templateUrl: './trashed.component.html',
  styleUrl: './trashed.component.css'
})
export class TrashedComponent implements OnInit {
  trashed$: Observable<Product[]>;

  constructor(private productService: ProductService) {
    this.trashed$ = this.productService.trashed$;
  }

  ngOnInit(): void {
    this.productService.fetchTrashed();
  }

  restore(id: number): void {
    this.productService.restoreProduct(id).subscribe();
  }

  forceDelete(id: number): void {
    if (!confirm('Eliminar permanentemente? Esta ação não pode ser revertida.')) return;
    this.productService.forceDeleteProduct(id).subscribe();
  }
}