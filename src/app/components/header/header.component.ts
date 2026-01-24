import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  terminoBusqueda: string = '';
  usuarioActual: any = null;
  totalItemsCarrito: number = 0;
  isLoggedIn: boolean = false;

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    // Suscribirse a cambios de autenticación
    this.authService.isAuthenticated$.subscribe((isAuth: boolean) => {
      this.isLoggedIn = isAuth;
      this.actualizarUsuario();
    });

    // Estado inicial
    this.actualizarUsuario();
  }

  private actualizarUsuario(): void {
    if (this.authService.isAuthenticated()) {
      const user = this.authService.getUsuarioActual();
      this.usuarioActual = user;

      // Solo clientes tienen items en carrito
      this.totalItemsCarrito = (user?.rol === 'CLIENTE') ? 3 : 0;
    } else {
      this.usuarioActual = null;
      this.totalItemsCarrito = 0;
    }
  }

  buscarProductos(): void {
    if (this.terminoBusqueda.trim()) {
      this.router.navigate(['/productos'], {
        queryParams: { search: this.terminoBusqueda }
      });
    }
  }

  // REGLAS DE VISIBILIDAD
  shouldShowCartIcon(): boolean {
    // SOLO clientes ven el carrito
    return this.isLoggedIn && this.usuarioActual?.rol === 'CLIENTE';
  }

  shouldShowNotificationsIcon(): boolean {
    // SOLO usuarios autenticados ven notificaciones
    return this.isLoggedIn;
  }

  shouldShowProfileLink(): boolean {
    // Mostrar perfil para usuarios autenticados
    return this.isLoggedIn && this.usuarioActual?.rol !== null;
  }

  // NAVEGACIÓN FUNCIONAL
  handleCartAccess(): void {
    if (!this.isLoggedIn) {
      this.router.navigate(['/login']);
      return;
    }

    if (this.usuarioActual?.rol !== 'CLIENTE') {
      return;
    }

    this.router.navigate(['/carrito']);
  }

  // CERRAR SESIÓN FUNCIONAL
  onLogout(): void {
    this.authService.logout();
  }

  // PERFIL DINÁMICO
  getProfileLink(): string {
    if (!this.usuarioActual?.rol || !this.usuarioActual?.id) return '/perfil';

    switch(this.usuarioActual.rol) {
      case 'CLIENTE':
        return `/perfil-cliente/${this.usuarioActual.id}`;
      case 'VENDEDOR':
        return `/perfil-vendedor/${this.usuarioActual.id}`;
      case 'ADMIN':
        return `/perfil-admin/${this.usuarioActual.id}`;
      default:
        return '/perfil';
    }
  }
}
