// src/app/components/header/header.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService, Usuario } from '../../services/auth.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit, OnDestroy {
  usuarioActual: Usuario | null = null;
  private userSubscription: Subscription = new Subscription();
  terminoBusqueda: string = '';
  totalItemsCarrito: number = 0;
  isMenuCollapsed: boolean = true;

  constructor(
    public authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.userSubscription = this.authService.usuario$.subscribe(
      (user: Usuario | null) => {
        this.usuarioActual = user;
      }
    );
    this.usuarioActual = this.authService.getUsuarioActual();
    this.actualizarCarrito();
  }

  ngOnDestroy() {
    if (this.userSubscription) {
      this.userSubscription.unsubscribe();
    }
  }

  buscarProductos(): void {
    if (this.terminoBusqueda.trim()) {
      this.router.navigate(['/productos'], {
        queryParams: { busqueda: this.terminoBusqueda.trim() }
      });
      this.terminoBusqueda = '';
    }
  }

  actualizarCarrito(): void {
    const carrito = JSON.parse(localStorage.getItem('tata_carrito') || '[]');
    this.totalItemsCarrito = carrito.reduce((total: number, item: any) => total + (item.cantidad || 1), 0);
  }

  cerrarSesion(): void {
    this.authService.logout();
  }
}
