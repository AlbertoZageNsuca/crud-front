import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { UserService, User } from '../../user.service';
import { Product } from '../../products/product';
import { AuthService } from '../../auth.service';
import { ModalComponent } from '../../shared/modal/modal.component/modal.component';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, ModalComponent],
  templateUrl: './usercomponent.html',
  styleUrl: './usercomponent.css'
})
export class UsersComponent implements OnInit {
  users: User[] = [];
  showProductsModal = false;
  selectedUser: User | null = null;
  userProducts: Product[] = [];
  loadingProducts = false;

  constructor(private userService: UserService, private authService: AuthService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getUsers().subscribe(data => this.users = data);
  }

  get isAdmin(): boolean {
    return this.authService.isAdmin();
  }

  openProductsModal(user: User): void {
    this.selectedUser = user;
    this.userProducts = [];
    this.loadingProducts = true;
    this.showProductsModal = true;

    this.userService.getUserProducts(user.id).subscribe({
      next: (products) => {
        this.userProducts = products;
        this.loadingProducts = false;
      },
      error: () => this.loadingProducts = false
    });
  }

  closeModal(): void {
    this.showProductsModal = false;
    this.selectedUser = null;
  }

  deleteUser(user: User): void {
    if (!confirm(`Tens a certeza que queres eliminar "${user.name}"?`)) return;
    this.userService.deleteUser(user.id).subscribe(() => {
      this.loadUsers();
    });
  }

  changeRole(user: User, event: Event): void {
    const role = (event.target as HTMLSelectElement).value;
    this.userService.updateRole(user.id, role).subscribe({
      next: () => user.role = role,
      error: () => alert('Erro ao atualizar role.')
    });
  }
}