import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, User } from '../../auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {
  user: User | null = null;
  form = { name: '', email: '' };
  error   = '';
  success = '';
  loading = false;

  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit(): void {
    const cached = this.auth.getCachedUser();
    if (cached) {
      this.user = cached;
      this.form = { name: cached.name, email: cached.email };
    }
    this.auth.me().subscribe({
      next: (user) => {
        this.user = user;
        this.form = { name: user.name, email: user.email };
      },
      error: () => this.router.navigate(['/login'])
    });
  }

  saveProfile(): void {
    this.error   = '';
    this.success = '';
    this.loading = true;
    this.auth.updateProfile(this.form).subscribe({
      next: () => {
        this.success = 'Perfil atualizado com sucesso!';
        this.loading = false;
        if (this.user) {
          this.user.name  = this.form.name;
          this.user.email = this.form.email;
        }
      },
      error: () => {
        this.error   = 'Erro ao atualizar o perfil.';
        this.loading = false;
      }
    });
  }

  logout(): void {

    localStorage.removeItem('token');
    this.auth.logout().subscribe({
      next: () => this.router.navigate(['/login']),
      error: () => this.router.navigate(['/login'])
    });
  }
}
