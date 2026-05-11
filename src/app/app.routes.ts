import { Routes } from '@angular/router';
import { authGuard } from './auth.guard';
import { adminGuard } from './admin.guard-guard';
import { loggedGuard } from './logged.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  {
    path: 'login',
    canActivate:[loggedGuard],
    loadComponent: () => import('./login/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    canActivate: [loggedGuard],
    loadComponent: () => import('./register/register/register.component').then(m => m.RegisterComponent)
  },
  {
  path: 'products/trashed',
  canActivate: [authGuard],
  loadComponent: () => import('./products/trashed/trashed.component').then(m => m.TrashedComponent)
  },
  {
    path: 'products',
    canActivate: [authGuard],
    loadComponent: () => import('./products/index/index').then(m => m.Index)
  },
  {
    path: 'profile',
    canActivate: [authGuard],
    loadComponent: () => import('./profile/profile/profile.component').then(m => m.ProfileComponent)
  },
  {
    path: 'users',
    canActivate: [adminGuard],
    loadComponent: () => import('./users/usercomponent/usercomponent').then(m => m.UsersComponent)
  },
  { path: '**', redirectTo: 'products' }
];
