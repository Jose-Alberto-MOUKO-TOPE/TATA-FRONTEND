import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { AuthService, Usuario } from '../../../services/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy {
  categorias = [
    { id: 1, nombre: 'Electrónica', icono: '📱', productos: 24 },
    { id: 2, nombre: 'Ropa', icono: '👕', productos: 42 },
    { id: 3, nombre: 'Hogar', icono: '🏠', productos: 18 },
    { id: 4, nombre: 'Deportes', icono: '⚽', productos: 31 }
  ];

  productosDestacados = [
    { id: 1, nombre: 'iPhone 13', precio: 699, categoria: 'Electrónica', imagen: 'https://via.placeholder.com/300x200' },
    { id: 2, nombre: 'Zapatillas Running', precio: 89, categoria: 'Deportes', imagen: 'https://via.placeholder.com/300x200' },
    { id: 3, nombre: 'Sofá Moderno', precio: 450, categoria: 'Hogar', imagen: 'https://via.placeholder.com/300x200' }
  ];

  usuarioActual: Usuario | null = null;
  private userSubscription: Subscription = new Subscription();

  constructor(private authService: AuthService) {}

  ngOnInit() {
    // Suscribirse a cambios en el usuario
    this.userSubscription = this.authService.currentUser$.subscribe(
      (user) => {
        this.usuarioActual = user;
      }
    );

    // Obtener usuario inicial
    this.usuarioActual = this.authService.getCurrentUser();
  }

  ngOnDestroy() {
    // Limpiar suscripción
    this.userSubscription.unsubscribe();
  }
}
