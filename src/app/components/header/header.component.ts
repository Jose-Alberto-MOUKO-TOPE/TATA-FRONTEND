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
  userRole: string | null = null;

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
      this.userRole = user?.rol || null;

      // Solo clientes tienen items en carrito
      this.totalItemsCarrito = (user?.rol === 'CLIENTE') ? 3 : 0;
    } else {
      this.usuarioActual = null;
      this.userRole = null;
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

  // MÉTODO CORREGIDO: Para ir a registro
  goToRegister(): void {
    console.log('Navegando a registro...');
    this.router.navigate(['/registro'])
      .then(success => {
        if (success) {
          console.log('Navegación exitosa a registro');
        } else {
          console.error('Error al navegar a registro');
          // Verificar si la ruta existe
          this.router.navigate(['/home']);
        }
      })
      .catch(err => {
        console.error('Error de navegación:', err);
      });
  }

  // MÉTODO PARA VENDER
  goToSell(): void {
    this.goToRegister(); // Vender también va a registro
  }

  // REGLAS DE VISIBILIDAD
  shouldShowCartIcon(): boolean {
    // SOLO clientes ven el carrito
    return this.isLoggedIn && this.userRole === 'CLIENTE';
  }

  shouldShowNotificationsIcon(): boolean {
    // SOLO usuarios autenticados ven notificaciones
    return this.isLoggedIn;
  }

  // NAVEGACIÓN FUNCIONAL
  handleCartAccess(): void {
    if (!this.isLoggedIn) {
      this.router.navigate(['/login']);
      return;
    }

    if (this.userRole !== 'CLIENTE') {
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
    if (!this.userRole || !this.usuarioActual?.id) return '/perfil';

    switch(this.userRole) {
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
