import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService, User } from '../../auth.service';
import { filter } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class NavbarComponent implements OnInit {
  user: User | null = null;
  menuOpen = false;

  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.loadUser();
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd)
    ).subscribe(() => this.loadUser());
  }

  private loadUser(): void {
    const cached = this.auth.getCachedUser();
    if (cached) {
      this.user = cached;
    } else if (this.auth.isLoggedIn()) {
      this.auth.me().subscribe({
        next: (u) => this.user = u,
        error: () => {}
      });
    }
  }

  get isAdmin(): boolean {
    return this.auth.isAdmin();
  }

  get initials(): string {
    if (!this.user) return '?';
    return this.user.name.charAt(0).toUpperCase();
  }

  logout(): void {
    this.auth.logout().subscribe({
      next: () => this.router.navigate(['/login']),
      error: () => this.router.navigate(['/login'])
    });
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }
}