// src/app/guards/vendedor.guard.ts - CORREGIDO
import { Injectable } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class VendedorGuardService {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(): boolean {
    if (this.authService.isAuthenticated() && this.authService.esVendedor()) {
      return true;
    }
    this.router.navigate(['/login']);
    return false;
  }
}

export const vendedorGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated() && authService.esVendedor()) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};
