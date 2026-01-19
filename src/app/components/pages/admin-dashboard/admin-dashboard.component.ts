import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NotificationService } from '../../../services/notificacion.service';

interface ProductoPendiente {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: string;
  vendedor: string;
  vendedorId: number;
  fechaCreacion: Date;
}

interface CategoriaPendiente {
  id: number;
  nombre: string;
  descripcion: string;
  creador: string;
  fechaSolicitud: Date;
  slotsRecomendados: number;
}

interface VendedorInfo {
  id: number;
  nombre: string;
  email: string;
  productosAprobados: number;
  productosPendientes: number;
  articulosVendidos: number;
  rating: number;
  activo: boolean;
  fechaRegistro: Date;
}

interface SlotConfig {
  categoria: string;
  categoriaId: number;
  slotsActuales: number;
  slotsUsados: number;
  slotsDisponibles: number;
}

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {
  // Pestañas activas
  activeTab: 'estadisticas' | 'productos' | 'categorias' | 'slots' | 'vendedores' = 'estadisticas';

  // Estadísticas
  estadisticas = {
    totalUsuarios: 156,
    totalVendedores: 42,
    totalClientes: 114,
    totalProductos: 289,
    productosPendientes: 8,
    categoriasPendientes: 3,
    ventasTotales: 1247,
    ingresosPlataforma: 6235,
    slotsConfigurados: 120
  };

  // Productos pendientes de aprobación
  productosPendientes: ProductoPendiente[] = [
    {
      id: 101,
      nombre: 'Laptop Gaming ASUS ROG',
      descripcion: 'RTX 4060, 16GB RAM, 1TB SSD',
      precio: 1299,
      categoria: 'Electrónica',
      vendedor: 'Carlos Ruiz',
      vendedorId: 1,
      fechaCreacion: new Date('2024-01-14')
    },
    {
      id: 102,
      nombre: 'Bicicleta de Montaña Trek',
      descripcion: 'Suspensión delantera, 21 velocidades',
      precio: 350,
      categoria: 'Deportes',
      vendedor: 'Ana Torres',
      vendedorId: 2,
      fechaCreacion: new Date('2024-01-13')
    },
    {
      id: 103,
      nombre: 'Silla Gamer Ergonómica',
      descripcion: 'Ajustable, soporte lumbar, color negro',
      precio: 189,
      categoria: 'Hogar',
      vendedor: 'Juan Pérez',
      vendedorId: 3,
      fechaCreacion: new Date('2024-01-12')
    }
  ];

  // Categorías pendientes de aprobación
  categoriasPendientes: CategoriaPendiente[] = [
    {
      id: 201,
      nombre: 'Instrumentos Musicales',
      descripcion: 'Guitarras, pianos, baterías y accesorios musicales',
      creador: 'María López',
      fechaSolicitud: new Date('2024-01-13'),
      slotsRecomendados: 10
    },
    {
      id: 202,
      nombre: 'Jardinería',
      descripcion: 'Herramientas, plantas, macetas y accesorios de jardín',
      creador: 'Pedro Sánchez',
      fechaSolicitud: new Date('2024-01-12'),
      slotsRecomendados: 8
    },
    {
      id: 203,
      nombre: 'Coleccionables',
      descripcion: 'Figuras, monedas, sellos y objetos de colección',
      creador: 'Laura Gómez',
      fechaSolicitud: new Date('2024-01-11'),
      slotsRecomendados: 6
    }
  ];

  // Vendedores registrados
  vendedores: VendedorInfo[] = [
    {
      id: 1,
      nombre: 'Carlos Ruiz',
      email: 'carlos@ejemplo.com',
      productosAprobados: 12,
      productosPendientes: 1,
      articulosVendidos: 45,
      rating: 4.8,
      activo: true,
      fechaRegistro: new Date('2023-10-15')
    },
    {
      id: 2,
      nombre: 'Ana Torres',
      email: 'ana@ejemplo.com',
      productosAprobados: 8,
      productosPendientes: 1,
      articulosVendidos: 32,
      rating: 4.6,
      activo: true,
      fechaRegistro: new Date('2023-11-20')
    },
    {
      id: 3,
      nombre: 'Juan Pérez',
      email: 'juan@ejemplo.com',
      productosAprobados: 15,
      productosPendientes: 0,
      articulosVendidos: 67,
      rating: 4.9,
      activo: true,
      fechaRegistro: new Date('2023-09-05')
    },
    {
      id: 4,
      nombre: 'María López',
      email: 'maria@ejemplo.com',
      productosAprobados: 5,
      productosPendientes: 2,
      articulosVendidos: 18,
      rating: 4.3,
      activo: false,
      fechaRegistro: new Date('2023-12-10')
    }
  ];

  // Configuración de slots por categoría
  slotsConfig: SlotConfig[] = [
    {
      categoria: 'Electrónica',
      categoriaId: 1,
      slotsActuales: 15,
      slotsUsados: 12,
      slotsDisponibles: 3
    },
    {
      categoria: 'Deportes',
      categoriaId: 2,
      slotsActuales: 12,
      slotsUsados: 8,
      slotsDisponibles: 4
    },
    {
      categoria: 'Hogar',
      categoriaId: 3,
      slotsActuales: 10,
      slotsUsados: 6,
      slotsDisponibles: 4
    },
    {
      categoria: 'Ropa',
      categoriaId: 4,
      slotsActuales: 8,
      slotsUsados: 3,
      slotsDisponibles: 5
    },
    {
      categoria: 'Libros',
      categoriaId: 5,
      slotsActuales: 6,
      slotsUsados: 2,
      slotsDisponibles: 4
    }
  ];

  // Variables para modales y formularios
  productoSeleccionado: ProductoPendiente | null = null;
  categoriaSeleccionada: CategoriaPendiente | null = null;
  vendedorSeleccionado: VendedorInfo | null = null;
  slotEditando: SlotConfig | null = null;

  motivoRechazo = '';
  nuevoSlotValue = 0;

  mostrarModalProducto = false;
  mostrarModalCategoria = false;
  mostrarModalVendedor = false;
  mostrarModalSlots = false;

  loading = false;

  constructor() {}

  ngOnInit() {
    this.cargarDatosAdmin();
  }

  cargarDatosAdmin() {
    this.loading = true;
    // Simulación de carga de datos
    setTimeout(() => {
      this.loading = false;
    }, 800);
  }

  cambiarTab(tab: 'estadisticas' | 'productos' | 'categorias' | 'slots' | 'vendedores') {
    this.activeTab = tab;
  }

  // Métodos para Productos
  revisarProducto(producto: ProductoPendiente) {
    this.productoSeleccionado = producto;
    this.mostrarModalProducto = true;
  }

  aprobarProducto() {
    if (!this.productoSeleccionado) return;

    this.loading = true;
    setTimeout(() => {
      // Simular aprobación
      const index = this.productosPendientes.findIndex(p => p.id === this.productoSeleccionado!.id);
      if (index > -1) {
        this.productosPendientes.splice(index, 1);
        this.estadisticas.productosPendientes--;
        this.estadisticas.totalProductos++;

        // Aquí se notificaría al vendedor (según tu backend)
        alert(`Producto "${this.productoSeleccionado!.nombre}" aprobado exitosamente. Se notificará al vendedor.`);
      }

      this.cerrarModalProducto();
      this.loading = false;
    }, 800);
  }

  rechazarProducto() {
    if (!this.productoSeleccionado || !this.motivoRechazo.trim()) {
      alert('Debes ingresar un motivo de rechazo');
      return;
    }

    this.loading = true;
    setTimeout(() => {
      // Simular rechazo
      const index = this.productosPendientes.findIndex(p => p.id === this.productoSeleccionado!.id);
      if (index > -1) {
        this.productosPendientes.splice(index, 1);
        this.estadisticas.productosPendientes--;

        // Aquí se notificaría al vendedor con el motivo (según tu backend)
        alert(`Producto "${this.productoSeleccionado!.nombre}" rechazado. Se notificará al vendedor con el motivo: ${this.motivoRechazo}`);
      }

      this.cerrarModalProducto();
      this.loading = false;
    }, 800);
  }

  cerrarModalProducto() {
    this.mostrarModalProducto = false;
    this.productoSeleccionado = null;
    this.motivoRechazo = '';
  }

  // Métodos para Categorías
  revisarCategoria(categoria: CategoriaPendiente) {
    this.categoriaSeleccionada = categoria;
    this.mostrarModalCategoria = true;
  }

  aprobarCategoria() {
    if (!this.categoriaSeleccionada) return;

    this.loading = true;
    setTimeout(() => {
      // Simular aprobación de categoría
      const index = this.categoriasPendientes.findIndex(c => c.id === this.categoriaSeleccionada!.id);
      if (index > -1) {
        // Agregar a slots config con valor recomendado
        this.slotsConfig.push({
          categoria: this.categoriaSeleccionada!.nombre,
          categoriaId: this.categoriaSeleccionada!.id,
          slotsActuales: this.categoriaSeleccionada!.slotsRecomendados,
          slotsUsados: 0,
          slotsDisponibles: this.categoriaSeleccionada!.slotsRecomendados
        });

        this.categoriasPendientes.splice(index, 1);
        this.estadisticas.categoriasPendientes--;
        this.estadisticas.slotsConfigurados += this.categoriaSeleccionada!.slotsRecomendados;

        alert(`Categoría "${this.categoriaSeleccionada!.nombre}" aprobada con ${this.categoriaSeleccionada!.slotsRecomendados} slots.`);
      }

      this.cerrarModalCategoria();
      this.loading = false;
    }, 800);
  }

  rechazarCategoria() {
    if (!this.categoriaSeleccionada || !this.motivoRechazo.trim()) {
      alert('Debes ingresar un motivo de rechazo');
      return;
    }

    this.loading = true;
    setTimeout(() => {
      const index = this.categoriasPendientes.findIndex(c => c.id === this.categoriaSeleccionada!.id);
      if (index > -1) {
        this.categoriasPendientes.splice(index, 1);
        this.estadisticas.categoriasPendientes--;

        alert(`Categoría "${this.categoriaSeleccionada!.nombre}" rechazada.`);
      }

      this.cerrarModalCategoria();
      this.loading = false;
    }, 800);
  }

  cerrarModalCategoria() {
    this.mostrarModalCategoria = false;
    this.categoriaSeleccionada = null;
    this.motivoRechazo = '';
  }

  // Métodos para Vendedores
  gestionarVendedor(vendedor: VendedorInfo) {
    this.vendedorSeleccionado = vendedor;
    this.mostrarModalVendedor = true;
  }

  activarVendedor() {
    if (!this.vendedorSeleccionado) return;

    this.vendedorSeleccionado.activo = true;
    alert(`Vendedor "${this.vendedorSeleccionado.nombre}" activado.`);
    this.cerrarModalVendedor();
  }

  desactivarVendedor() {
    if (!this.vendedorSeleccionado) return;

    this.vendedorSeleccionado.activo = false;
    alert(`Vendedor "${this.vendedorSeleccionado.nombre}" desactivado.`);
    this.cerrarModalVendedor();
  }

  cerrarModalVendedor() {
    this.mostrarModalVendedor = false;
    this.vendedorSeleccionado = null;
  }

  // Métodos para Slots
  editarSlots(slot: SlotConfig) {
    this.slotEditando = { ...slot };
    this.nuevoSlotValue = slot.slotsActuales;
    this.mostrarModalSlots = true;
  }

  guardarSlots() {
    if (!this.slotEditando) return;

    this.loading = true;
    setTimeout(() => {
      const index = this.slotsConfig.findIndex(s => s.categoriaId === this.slotEditando!.categoriaId);
      if (index > -1) {
        const diferencia = this.nuevoSlotValue - this.slotsConfig[index].slotsActuales;

        this.slotsConfig[index].slotsActuales = this.nuevoSlotValue;
        this.slotsConfig[index].slotsDisponibles += diferencia;

        this.estadisticas.slotsConfigurados += diferencia;

        alert(`Slots para "${this.slotEditando!.categoria}" actualizados a ${this.nuevoSlotValue}.`);
      }

      this.cerrarModalSlots();
      this.loading = false;
    }, 800);
  }

  cerrarModalSlots() {
    this.mostrarModalSlots = false;
    this.slotEditando = null;
    this.nuevoSlotValue = 0;
  }
}
