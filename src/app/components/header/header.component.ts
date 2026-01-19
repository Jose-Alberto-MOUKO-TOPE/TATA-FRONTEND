import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { AuthService, Usuario } from '../../services/auth.service';
import { CarritoService } from '../../services/carrito.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit, OnDestroy {
  isMenuCollapsed = true;
  mostrarNotificaciones = false;
  terminoBusqueda = '';

  usuarioActual: Usuario | null = null;
  totalItemsCarrito = 0;
  notificacionesNoLeidas = 0;

  notificaciones: any[] = [
    {
      id: 1,
      titulo: 'Producto Aprobado',
      mensaje: 'Tu producto "iPhone 13" ha sido aprobado.',
      tipo: 'SUCCESS',
      fecha: new Date(),
      leida: false
    }
  ];

  private userSubscription: Subscription = new Subscription();
  private carritoSubscription: Subscription = new Subscription();

  constructor(
    private authService: AuthService,
    private carritoService: CarritoService,
    private router: Router
  ) {}

  ngOnInit() {
    // Suscribirse a cambios en el usuario
    this.userSubscription = this.authService.currentUser$.subscribe(
      (user) => {
        this.usuarioActual = user;
      }
    );

    // Suscribirse a cambios en el carrito
    this.carritoSubscription = this.carritoService.getCarrito().subscribe(
      (carrito) => {
        this.totalItemsCarrito = carrito.reduce((total, item) => total + item.cantidad, 0);
      }
    );

    // Obtener valores iniciales
    this.usuarioActual = this.authService.getCurrentUser();
    this.totalItemsCarrito = this.carritoService.getTotalItems();

    // Contar notificaciones no leídas
    this.actualizarNotificaciones();
  }

  ngOnDestroy() {
    this.userSubscription.unsubscribe();
    this.carritoSubscription.unsubscribe();
  }

  buscarProductos() {
    if (this.terminoBusqueda.trim()) {
      this.router.navigate(['/productos'], {
        queryParams: { busqueda: this.terminoBusqueda }
      });
      this.terminoBusqueda = '';
      this.isMenuCollapsed = true;
    }
  }

  toggleNotificaciones() {
    this.mostrarNotificaciones = !this.mostrarNotificaciones;
  }

  cerrarSesion() {
    this.authService.logout();
    this.usuarioActual = null;
    this.router.navigate(['/login']);
    this.isMenuCollapsed = true;
  }

  private actualizarNotificaciones() {
    this.notificacionesNoLeidas = this.notificaciones.filter(n => !n.leida).length;
  }
}
