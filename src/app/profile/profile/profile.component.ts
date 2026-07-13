import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, User } from '../../auth.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit, OnDestroy {
  user: User | null = null;
  form!: FormGroup;
  error   = '';
  success = '';
  loading = false;
  private sub = new Subscription();

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  get f() { return this.form.controls; }

  ngOnInit(): void {
    this.sub.add(
      this.auth.me().subscribe({
        next: (user) => {
          this.user = user;
          this.form.patchValue({ name: user.name, email: user.email });
        },
        error: () => this.router.navigate(['/login'])
      })
    );
  }

  saveProfile(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    this.error   = '';
    this.success = '';
    this.loading = true;

    this.sub.add(
      this.auth.updateProfile(this.form.value).subscribe({
        next: () => {
          this.success = 'Perfil atualizado com sucesso!';
          this.loading = false;
        },
        error: () => {
          this.error   = 'Erro ao atualizar o perfil.';
          this.loading = false;
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    this.auth.logout().subscribe({
      next: () => this.router.navigate(['/login']),
      error: () => this.router.navigate(['/login'])
    });
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
}
