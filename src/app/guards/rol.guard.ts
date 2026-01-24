import { Injectable } from '@angular/core';
import { Router, ActivatedRouteSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const userRole = this.authService.getUserRole();
    const requiredRoles = route.data['roles'] as Array<string>;

    if (!userRole) {
      this.router.navigate(['/login']);
      return false;
    }

    if (requiredRoles && requiredRoles.indexOf(userRole) === -1) {
      // Redirigir a home si no tiene el rol requerido
      this.router.navigate(['/home']);
      return false;
    }

    return true;
  }
}
