import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router'; // AÑADIDO Router
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-producto-detalle',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './producto-detalle.component.html',
  styleUrls: ['./producto-detalle.component.css']
})
export class ProductoDetalleComponent implements OnInit {
  productoId: number = 0;
  producto: any = null;
  error: string = '';
  cantidad: number = 1;

  constructor(
    private route: ActivatedRoute,
    private router: Router, // AÑADIDO
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.productoId = +params['id'];
      this.cargarProducto();
    });
  }

  cargarProducto(): void {
    // Datos de ejemplo
    this.producto = {
      id: this.productoId,
      nombre: `Producto ${this.productoId}`,
      precio: this.productoId * 100,
      descripcion: `Descripción detallada del producto ${this.productoId}`,
      categoria: 'Electrónica',
      stock: 10
    };
  }

  decrementarCantidad(): void {
    if (this.cantidad > 1) {
      this.cantidad--;
    }
  }

  incrementarCantidad(): void {
    if (this.cantidad < (this.producto?.stock || 10)) {
      this.cantidad++;
    }
  }

  agregarAlCarrito(): void {
    // VERIFICAR AUTENTICACIÓN Y ROL
    if (!this.authService.isAuthenticated()) {
      // Redirigir a login
      this.router.navigate(['/login']); // AHORA SÍ FUNCIONA
      return;
    }

    if (this.authService.getUserRole() !== 'CLIENTE') {
      // No hacer nada si no es cliente
      return;
    }

    // Lógica para agregar al carrito
    console.log('Agregando al carrito:', {
      producto: this.producto,
      cantidad: this.cantidad
    });
  }
}
