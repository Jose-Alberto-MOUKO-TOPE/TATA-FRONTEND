import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface ProductoVendedor {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: string;
  estado: 'PENDIENTE' | 'APROBADO' | 'RECHAZADO';
  motivoRechazo?: string;
  fechaCreacion: Date;
  articulosCount: number;
}

interface ArticuloVendedor {
  id: number;
  productoNombre: string;
  precioVenta: number;
  estado: 'DISPONIBLE' | 'RESERVADO' | 'VENDIDO';
  fechaPublicacion: Date;
  categoria: string;
}

interface SlotCategoria {
  categoria: string;
  slotsTotales: number;
  slotsUsados: number;
  slotsDisponibles: number;
}

@Component({
  selector: 'app-vendedor-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './vendedor-dashboard.component.html',
  styleUrls: ['./vendedor-dashboard.component.css']
})
export class VendedorDashboardComponent implements OnInit {
  // Pestañas activas
  activeTab: 'estadisticas' | 'productos' | 'articulos' | 'slots' = 'estadisticas';

  // Estadísticas
  estadisticas = {
    totalProductos: 12,
    productosAprobados: 8,
    productosPendientes: 3,
    productosRechazados: 1,
    totalArticulos: 24,
    articulosVendidos: 18,
    articulosDisponibles: 6,
    slotsTotales: 30,
    slotsUsados: 18,
    slotsDisponibles: 12,
    ingresosTotales: 5420,
    ratingPromedio: 4.7
  };

  // Productos del vendedor
  productos: ProductoVendedor[] = [
    {
      id: 1,
      nombre: 'iPhone 13 Pro',
      descripcion: 'Teléfono en excelente estado',
      precio: 699,
      categoria: 'Electrónica',
      estado: 'APROBADO',
      fechaCreacion: new Date('2024-01-15'),
      articulosCount: 5
    },
    {
      id: 2,
      nombre: 'Zapatillas Running',
      descripcion: 'Talla 42, poco uso',
      precio: 89,
      categoria: 'Deportes',
      estado: 'APROBADO',
      fechaCreacion: new Date('2024-01-14'),
      articulosCount: 3
    },
    {
      id: 3,
      nombre: 'Sofá Moderno',
      descripcion: 'Color gris, perfecto estado',
      precio: 450,
      categoria: 'Hogar',
      estado: 'PENDIENTE',
      fechaCreacion: new Date('2024-01-13'),
      articulosCount: 0
    },
    {
      id: 4,
      nombre: 'Laptop Dell XPS',
      descripcion: 'i7, 16GB RAM',
      precio: 899,
      categoria: 'Electrónica',
      estado: 'RECHAZADO',
      motivoRechazo: 'Precio muy alto para el mercado',
      fechaCreacion: new Date('2024-01-12'),
      articulosCount: 0
    }
  ];

  // Artículos publicados
  articulos: ArticuloVendedor[] = [
    {
      id: 101,
      productoNombre: 'iPhone 13 Pro',
      precioVenta: 699,
      estado: 'VENDIDO',
      fechaPublicacion: new Date('2024-01-10'),
      categoria: 'Electrónica'
    },
    {
      id: 102,
      productoNombre: 'iPhone 13 Pro',
      precioVenta: 699,
      estado: 'DISPONIBLE',
      fechaPublicacion: new Date('2024-01-12'),
      categoria: 'Electrónica'
    },
    {
      id: 103,
      productoNombre: 'Zapatillas Running',
      precioVenta: 89,
      estado: 'DISPONIBLE',
      fechaPublicacion: new Date('2024-01-11'),
      categoria: 'Deportes'
    },
    {
      id: 104,
      productoNombre: 'Zapatillas Running',
      precioVenta: 85,
      estado: 'RESERVADO',
      fechaPublicacion: new Date('2024-01-13'),
      categoria: 'Deportes'
    }
  ];

  // Slots por categoría
  slots: SlotCategoria[] = [
    {
      categoria: 'Electrónica',
      slotsTotales: 10,
      slotsUsados: 8,
      slotsDisponibles: 2
    },
    {
      categoria: 'Deportes',
      slotsTotales: 8,
      slotsUsados: 6,
      slotsDisponibles: 2
    },
    {
      categoria: 'Hogar',
      slotsTotales: 6,
      slotsUsados: 3,
      slotsDisponibles: 3
    },
    {
      categoria: 'Ropa',
      slotsTotales: 6,
      slotsUsados: 1,
      slotsDisponibles: 5
    }
  ];

  // Formulario para nuevo producto
  nuevoProducto = {
    nombre: '',
    descripcion: '',
    precio: 0,
    categoria: '',
    imagenUrl: ''
  };

  categorias = ['Electrónica', 'Ropa', 'Hogar', 'Deportes', 'Libros', 'Juguetes'];

  mostrarFormulario = false;
  loading = false;

  constructor() {}

  ngOnInit() {
    // Aquí cargaríamos datos reales del backend
    this.cargarDatosVendedor();
  }

  cargarDatosVendedor() {
    // Simulación de carga de datos
    this.loading = true;
    setTimeout(() => {
      this.loading = false;
    }, 500);
  }

  cambiarTab(tab: 'estadisticas' | 'productos' | 'articulos' | 'slots') {
    this.activeTab = tab;
  }

  crearProducto() {
    if (!this.nuevoProducto.nombre || !this.nuevoProducto.categoria || this.nuevoProducto.precio <= 0) {
      alert('Por favor completa todos los campos obligatorios');
      return;
    }

    this.loading = true;

    // Simulación de creación de producto
    setTimeout(() => {
      const nuevo: ProductoVendedor = {
        id: this.productos.length + 1,
        nombre: this.nuevoProducto.nombre,
        descripcion: this.nuevoProducto.descripcion,
        precio: this.nuevoProducto.precio,
        categoria: this.nuevoProducto.categoria,
        estado: 'PENDIENTE', // Según flujo backend
        fechaCreacion: new Date(),
        articulosCount: 0
      };

      this.productos.unshift(nuevo);
      this.estadisticas.totalProductos++;
      this.estadisticas.productosPendientes++;

      // Reset formulario
      this.nuevoProducto = {
        nombre: '',
        descripcion: '',
        precio: 0,
        categoria: '',
        imagenUrl: ''
      };
      this.mostrarFormulario = false;
      this.loading = false;

      alert('Producto creado exitosamente. Debes esperar aprobación del administrador.');
    }, 1000);
  }

  publicarArticulo(productoId: number) {
    const producto = this.productos.find(p => p.id === productoId);
    if (!producto) return;

    if (producto.estado !== 'APROBADO') {
      alert('Solo puedes publicar artículos de productos aprobados');
      return;
    }

    // Verificar slots disponibles
    const slotCategoria = this.slots.find(s => s.categoria === producto.categoria);
    if (slotCategoria && slotCategoria.slotsDisponibles <= 0) {
      alert(`No tienes slots disponibles en la categoría ${producto.categoria}`);
      return;
    }

    // Simulación de publicación
    this.loading = true;
    setTimeout(() => {
      const nuevoArticulo: ArticuloVendedor = {
        id: this.articulos.length + 1,
        productoNombre: producto.nombre,
        precioVenta: producto.precio,
        estado: 'DISPONIBLE',
        fechaPublicacion: new Date(),
        categoria: producto.categoria
      };

      this.articulos.unshift(nuevoArticulo);
      producto.articulosCount++;

      // Actualizar slots
      if (slotCategoria) {
        slotCategoria.slotsUsados++;
        slotCategoria.slotsDisponibles--;
      }

      // Actualizar estadísticas
      this.estadisticas.totalArticulos++;
      this.estadisticas.articulosDisponibles++;
      this.estadisticas.slotsUsados++;
      this.estadisticas.slotsDisponibles--;

      this.loading = false;
      alert('Artículo publicado exitosamente');
    }, 800);
  }

  eliminarProducto(productoId: number) {
    if (!confirm('¿Estás seguro de eliminar este producto?')) return;

    const index = this.productos.findIndex(p => p.id === productoId);
    if (index > -1) {
      const producto = this.productos[index];

      // Actualizar estadísticas
      this.estadisticas.totalProductos--;
      if (producto.estado === 'APROBADO') this.estadisticas.productosAprobados--;
      if (producto.estado === 'PENDIENTE') this.estadisticas.productosPendientes--;
      if (producto.estado === 'RECHAZADO') this.estadisticas.productosRechazados--;

      this.productos.splice(index, 1);
    }
  }
}
