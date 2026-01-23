import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-producto-detalle',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './producto-detalle.component.html',
  styleUrls: ['./producto-detalle.component.css']
})
export class ProductoDetalleComponent implements OnInit {
  producto: any = null;
  error: string = '';
  cantidad: number = 1;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = params['id'];
      if (id) {
        this.cargarProducto(id);
      }
    });
  }

  cargarProducto(id: string): void {
    setTimeout(() => {
      this.producto = {
        id: id,
        nombre: `Producto ${id} - iPhone 13 Pro`,
        descripcion: 'Teléfono inteligente en excelente estado. Incluye cargador original y funda de regalo. 256GB de almacenamiento, batería al 95% de capacidad.',
        precio: 699,
        categoria: 'Electrónicos',
        estado: 'DISPONIBLE',
        vendedor: {
          nombre: 'Juan Pérez'
        },
        imagenes: [
          'https://via.placeholder.com/600x400/2563eb/ffffff?text=Producto+Frontal'
        ],
        fechaPublicacion: new Date('2024-01-15'),
        stock: 5
      };

      if (Array.isArray(this.producto.imagenes) && this.producto.imagenes.length > 0) {
        this.producto.imagenPrincipal = this.producto.imagenes[0];
      }
    }, 500);
  }

  incrementarCantidad(): void {
    const stock = this.producto?.stock || 5;
    if (this.cantidad < stock) {
      this.cantidad++;
    }
  }

  decrementarCantidad(): void {
    if (this.cantidad > 1) {
      this.cantidad--;
    }
  }

  agregarAlCarrito(): void {
    let carrito = JSON.parse(localStorage.getItem('tata_carrito') || '[]');
    const itemIndex = carrito.findIndex((item: any) => item.id === this.producto.id);

    if (itemIndex > -1) {
      carrito[itemIndex].cantidad += this.cantidad;
    } else {
      carrito.push({
        ...this.producto,
        cantidad: this.cantidad
      });
    }

    localStorage.setItem('tata_carrito', JSON.stringify(carrito));
    alert(`¡${this.cantidad} ${this.producto.nombre} agregado al carrito!`);
    window.location.reload();
  }
}
