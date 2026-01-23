// src/app/guards/admin.guard.ts - CORREGIDO
import { Injectable } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AdminGuardService {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(): boolean {
    if (this.authService.isAuthenticated() && this.authService.esAdmin()) {
      return true;
    }
    this.router.navigate(['/login']);
    return false;
  }
}

export const adminGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated() && authService.esAdmin()) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};
