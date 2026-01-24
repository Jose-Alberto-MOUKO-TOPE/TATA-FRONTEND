import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  productosDestacados: any[] = [];

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.cargarProductosDestacados();
  }

  cargarProductosDestacados(): void {
    this.productosDestacados = [
      {
        id: 1,
        nombre: 'Laptop Gamer',
        precio: 1200,
        imagen: 'https://via.placeholder.com/300x200/2563eb/ffffff?text=Laptop+Gamer',
        categoria: 'Electrónicos'
      },
      {
        id: 2,
        nombre: 'Zapatos Deportivos',
        precio: 80,
        imagen: 'https://via.placeholder.com/300x200/059669/ffffff?text=Zapatos+Deportivos',
        categoria: 'Ropa'
      },
      {
        id: 3,
        nombre: 'Sofá Moderno',
        precio: 500,
        imagen: 'https://via.placeholder.com/300x200/7c3aed/ffffff?text=Sofá+Moderno',
        categoria: 'Hogar'
      },
      {
        id: 4,
        nombre: 'Smartphone',
        precio: 700,
        imagen: 'https://via.placeholder.com/300x200/f59e0b/ffffff?text=Smartphone',
        categoria: 'Electrónicos'
      }
    ];
  }

  // VER DETALLES FUNCIONAL
  verDetalles(productoId: number): void {
    this.router.navigate(['/producto-detalle', productoId]);
  }

  agregarAlCarrito(producto: any): void {
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login']);
      return;
    }

    if (!this.authService.esCliente()) {
      return;
    }

    console.log('Producto agregado al carrito:', producto);
  }
}
