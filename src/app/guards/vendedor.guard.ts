import { Injectable } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class VendedorGuard {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(): boolean {
    if (this.authService.hasRole('VENDEDOR')) {
      return true;
    }

    // Redirigir al login si no es vendedor
    this.router.navigate(['/login']);
    return false;
  }
}

// Función para usar en rutas
export const vendedorGuard: CanActivateFn = () => {
  const authService = new AuthService(null as any);
  const router = new Router();

  if (authService.hasRole('VENDEDOR')) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};
