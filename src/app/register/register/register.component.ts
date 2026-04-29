import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  form = { name: '', email: '', password: '', password_confirmation: '' };
  error = '';
  loading = false;

  constructor(private auth: AuthService, private router: Router) {}

  register(): void {
    this.error = '';

    if (this.form.password !== this.form.password_confirmation) {
      this.error = 'As passwords não coincidem.';
      return;
    }

    this.loading = true;

    this.auth.register(this.form).subscribe({
      next: () => this.router.navigate(['/products']),
      error: () => {
        this.error = 'Erro ao criar conta. Verifica os dados.';
        this.loading = false;
      }
    });
  }
}
