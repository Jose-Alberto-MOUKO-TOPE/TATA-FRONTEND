import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';

@Component({
  selector: 'app-producto-detalle',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './producto-detalle.component.html',
  styleUrls: ['./producto-detalle.component.css']
})
export class ProductoDetalleComponent implements OnInit {
  producto: any = null;
  cantidad = 1;
  productosRelacionados = [
    { id: 7, nombre: 'iPad Air', precio: 499, categoria: 'Electrónica' },
    { id: 8, nombre: 'Auriculares Bluetooth', precio: 89, categoria: 'Electrónica' },
    { id: 9, nombre: 'Smartwatch', precio: 199, categoria: 'Electrónica' }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    // Simulación de producto
    this.producto = {
      id: id,
      nombre: `Producto ${id} - iPhone 13 Pro`,
      descripcion: 'Teléfono inteligente en excelente estado. Incluye cargador original y funda de regalo. 256GB de almacenamiento, batería al 95% de capacidad.',
      precio: 699,
      categoria: 'Electrónica',
      estado: 'APROBADO',
      vendedor: {
        nombre: 'Juan Pérez',
        rating: 4.8,
        ventas: 42,
        miembroDesde: '2023-01-15'
      },
      especificaciones: [
        'Marca: Apple',
        'Modelo: iPhone 13 Pro',
        'Almacenamiento: 256GB',
        'Color: Azul Sierra',
        'Estado: Como nuevo',
        'Incluye: Cargador, funda'
      ],
      imagenes: [
        'https://via.placeholder.com/600x400/2563eb/ffffff?text=Producto+Frontal',
        'https://via.placeholder.com/600x400/10b981/ffffff?text=Producto+Trasero',
        'https://via.placeholder.com/600x400/8b5cf6/ffffff?text=Producto+Lateral'
      ]
    };
  }

  agregarAlCarrito() {
    alert(`¡${this.cantidad} ${this.producto.nombre} agregado al carrito!`);
    // Aquí iría la lógica real del carrito
  }

  incrementarCantidad() {
    this.cantidad++;
  }

  decrementarCantidad() {
    if (this.cantidad > 1) {
      this.cantidad--;
    }
  }
}
