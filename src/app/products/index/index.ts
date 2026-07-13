import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule, CurrencyPipe, AsyncPipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Observable, Subscription } from 'rxjs';
import { Product } from '../product';
import { ProductService } from '../product-service';
import { ModalComponent } from '../../shared/modal/modal.component/modal.component';

@Component({
  selector: 'app-index',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CurrencyPipe, AsyncPipe, ModalComponent],
  templateUrl: './index.html',
  styleUrl: './index.css',
})
export class Index implements OnInit, OnDestroy {
  products$: Observable<Product[]>;

  showCreateModal = false;
  showEditModal   = false;
  createForm!: FormGroup;
  editForm!: FormGroup;
  editingProduct: Product | null = null;
  private sub = new Subscription();

  constructor(
    private fb: FormBuilder,
    private productService: ProductService
  ) {
    this.products$ = this.productService.products$;

    this.createForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      price: [null, [Validators.required, Validators.min(0.01)]]
    });

    this.editForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      price: [null, [Validators.required, Validators.min(0.01)]]
    });
  }

  ngOnInit(): void {
    this.productService.fetchProducts();
  }

  openCreateModal(): void {
    this.createForm.reset({ name: '', price: 0 });
    this.showCreateModal = true;
  }

  openEditModal(product: Product): void {
    this.editingProduct = product;
    this.editForm.reset({ name: product.name, price: product.price });
    this.showEditModal = true;
  }

  closeModals(): void {
    this.showCreateModal = false;
    this.showEditModal   = false;
    this.editingProduct  = null;
  }

  createProduct(): void {
    this.createForm.markAllAsTouched();
    if (this.createForm.invalid) return;

    this.sub.add(
      this.productService.createProduct(this.createForm.value).subscribe({
        next: () => this.closeModals()
      })
    );
  }

  updateProduct(): void {
    this.editForm.markAllAsTouched();
    if (this.editForm.invalid || !this.editingProduct) return;

    this.sub.add(
      this.productService.updateProduct(this.editingProduct.id, this.editForm.value).subscribe({
        next: () => this.closeModals()
      })
    );
  }

  deleteProduct(id: number): void {
    if (!confirm('Tens a certeza que queres eliminar este produto?')) return;
    this.sub.add(
      this.productService.deleteProduct(id).subscribe()
    );
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
}
