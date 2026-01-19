import { Injectable } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(): boolean {
    if (this.authService.hasRole('ADMIN')) {
      return true;
    }

    // Redirigir al login si no es admin
    this.router.navigate(['/login']);
    return false;
  }
}

// Función para usar en rutas
export const adminGuard: CanActivateFn = () => {
  const authService = new AuthService(null as any);
  const router = new Router();

  if (authService.hasRole('ADMIN')) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};
