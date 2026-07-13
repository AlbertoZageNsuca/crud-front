import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService, User } from '../../auth.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class NavbarComponent implements OnInit, OnDestroy {
  user: User | null = null;
  menuOpen = false;
  mobileMenuOpen = false;
  private sub = new Subscription();

  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.sub.add(
      this.auth.user$.subscribe(u => this.user = u)
    );
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  get isAdmin(): boolean {
    return this.auth.isAdmin();
  }

  get initials(): string {
    if (!this.user) return '?';
    return this.user.name.charAt(0).toUpperCase();
  }

  logout(): void {
    this.mobileMenuOpen = false;
    this.menuOpen = false;
    this.auth.logout().subscribe({
      next: () => this.router.navigate(['/login']),
      error: () => this.router.navigate(['/login'])
    });
  }

  toggleUserMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
    this.menuOpen = false;
  }

  closeAll(): void {
    this.menuOpen = false;
    this.mobileMenuOpen = false;
  }
}
