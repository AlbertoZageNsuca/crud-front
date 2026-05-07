import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe, AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { Product } from '../product';
import { ProductService } from '../product-service';
import { ModalComponent } from '../../shared/modal/modal.component/modal.component';

@Component({
  selector: 'app-index',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe, AsyncPipe, ModalComponent],
  templateUrl: './index.html',
  styleUrl: './index.css',
})
export class Index implements OnInit {
  products$: Observable<Product[]>;

  showCreateModal = false;
  showEditModal   = false;
  newProduct  = { name: '', price: 0 };
  editProduct = { id: 0, name: '', price: 0 };
  createErrors: Record<string, string> = {};
  editErrors:   Record<string, string> = {};

  constructor(private productService: ProductService) {
    this.products$ = this.productService.products$;
  }

  ngOnInit(): void {
    this.productService.fetchProducts();
  }

  openCreateModal(): void {
    this.newProduct = { name: '', price: 0 };
    this.createErrors = {};
    this.showCreateModal = true;
  }

  openEditModal(product: Product): void {
    this.editProduct = { ...product };
    this.editErrors = {};
    this.showEditModal = true;
  }

  closeModals(): void {
    this.showCreateModal = false;
    this.showEditModal   = false;
    this.createErrors    = {};
    this.editErrors      = {};
  }

  validateProduct(p: { name: string; price: number }, errors: Record<string, string>): boolean {
    Object.keys(errors).forEach(k => delete errors[k]);
    if (!p.name || p.name.trim().length < 2) {
      errors['name'] = 'O nome deve ter pelo menos 2 caracteres.';
    }
    if (p.price === null || p.price === undefined || p.price < 0) {
      errors['price'] = 'O preco nao pode ser negativo.';
    }
    return Object.keys(errors).length === 0;
  }

  createProduct(): void {
    if (!this.validateProduct(this.newProduct, this.createErrors)) return;
    this.productService.createProduct(this.newProduct).subscribe(() => {
      this.closeModals();
    });
  }

  updateProduct(): void {
    if (!this.validateProduct(this.editProduct, this.editErrors)) return;
    this.productService.updateProduct(this.editProduct.id, this.editProduct).subscribe(() => {
      this.closeModals();
    });
  }

  deleteProduct(id: number): void {
    if (!confirm('Tens a certeza que queres eliminar este produto?')) return;
    this.productService.deleteProduct(id).subscribe();
  }
}
