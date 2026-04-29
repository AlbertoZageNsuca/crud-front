import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from '../product';
import { ProductService } from '../product-service';
import { ModalComponent } from '../../shared/modal/modal.component/modal.component';

@Component({
  selector: 'app-index',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe, ModalComponent],
  templateUrl: './index.html',
  styleUrl: './index.css',
})
export class Index implements OnInit {
  products: Product[] = [];

  showCreateModal = false;
  showEditModal   = false;

  newProduct  = { name: '', price: 0 };
  editProduct = { id: 0, name: '', price: 0 };

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.products = []; // limpa antes de recarregar
    this.productService.getProducts().subscribe((data: Product[]) => {
      this.products = data;
    });
  }

  openCreateModal(): void {
    this.newProduct = { name: '', price: 0 };
    this.showCreateModal = true;
  }

  openEditModal(product: Product): void {
    this.editProduct = { ...product };
    this.showEditModal = true;
  }

  closeModals(): void {
    this.showCreateModal = false;
    this.showEditModal   = false;
  }

  createProduct(): void {
    if (!this.newProduct.name || this.newProduct.price < 0) return;
    this.productService.createProduct(this.newProduct).subscribe(() => {
      this.loadProducts();
      this.closeModals();
    });
  }

  updateProduct(): void {
    if (!this.editProduct.name || this.editProduct.price < 0) return;
    this.productService.updateProduct(this.editProduct.id, this.editProduct).subscribe(() => {
      this.loadProducts();
      this.closeModals();
    });
  }

  deleteProduct(id: number): void {
    if (!confirm('Tens a certeza que queres eliminar este produto?')) return;
    this.productService.deleteProduct(id).subscribe(() => {
      this.loadProducts();
    });
  }
}
