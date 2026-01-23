import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: string;
  estado: string;
  imagenUrl: string;
  vendedor: string;
  fecha: Date;
}

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.css']
})
export class ProductosComponent implements OnInit {
  productos: Producto[] = [];
  productosFiltrados: Producto[] = [];

  // IMPORTANTE: Los nombres aquí deben coincidir con los del home
  categorias = [
    { id: 1, nombre: 'Ropa' },           // Cambiado de 'Electrónica'
    { id: 2, nombre: 'Electrónicos' },   // Cambiado de 'Ropa'
    { id: 3, nombre: 'Hogar' },
    { id: 4, nombre: 'Deportes' },
    { id: 5, nombre: 'Libros' },
    { id: 6, nombre: 'Juguetes' }
  ];

  // Para el Punto 5: filtros simplificados
  filtros = {
    busqueda: '',
    categoria: '',  // Mantenemos solo categoría del Punto 5
    // Eliminamos minPrecio, maxPrecio, estado
    // Mantenemos orden pero será simplificado en HTML
    orden: 'recientes'
  };

  // Para el Punto 4: parámetro de categoría desde home
  categoriaFiltro: string = '';

  loading = false;
  totalProductos = 0;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.cargarProductos();

    // PUNTO 4: Leer parámetro de categoría de la URL
    this.route.queryParams.subscribe(params => {
      // Primero, verificar si viene categoría desde home
      if (params['categoria']) {
        this.categoriaFiltro = params['categoria'];
        // Aplicar el filtro automáticamente
        this.aplicarFiltroCategoria();
      }

      // También mantener compatibilidad con otros parámetros
      if (params['busqueda']) {
        this.filtros.busqueda = params['busqueda'];
      }
      // No usamos params['categoria'] aquí porque ya lo manejamos arriba

      // Aplicar filtros si no venimos de home
      if (!params['categoria']) {
        this.aplicarFiltros();
      }
    });
  }

  cargarProductos() {
    this.loading = true;

    // Simulación de productos (AJUSTA LAS CATEGORÍAS para coincidir)
    setTimeout(() => {
      this.productos = [
        {
          id: 1,
          nombre: 'iPhone 13 Pro',
          descripcion: 'Teléfono en excelente estado, 256GB',
          precio: 699,
          categoria: 'Electrónicos',  // Cambiado de 'Electrónica'
          estado: 'APROBADO',
          imagenUrl: 'https://via.placeholder.com/300x200/2563eb/ffffff?text=iPhone+13',
          vendedor: 'Juan Pérez',
          fecha: new Date('2024-01-15')
        },
        {
          id: 2,
          nombre: 'Zapatillas Running Nike',
          descripcion: 'Talla 42, poco uso',
          precio: 89,
          categoria: 'Deportes',
          estado: 'APROBADO',
          imagenUrl: 'https://via.placeholder.com/300x200/10b981/ffffff?text=Zapatillas',
          vendedor: 'María López',
          fecha: new Date('2024-01-14')
        },
        {
          id: 3,
          nombre: 'Sofá Moderno 3 plazas',
          descripcion: 'Color gris, perfecto estado',
          precio: 450,
          categoria: 'Hogar',
          estado: 'APROBADO',
          imagenUrl: 'https://via.placeholder.com/300x200/8b5cf6/ffffff?text=Sofá',
          vendedor: 'Carlos Ruiz',
          fecha: new Date('2024-01-13')
        },
        {
          id: 4,
          nombre: 'Laptop Dell XPS 15',
          descripcion: 'i7, 16GB RAM, 512GB SSD',
          precio: 899,
          categoria: 'Electrónicos',  // Cambiado de 'Electrónica'
          estado: 'PENDIENTE',
          imagenUrl: 'https://via.placeholder.com/300x200/3b82f6/ffffff?text=Laptop',
          vendedor: 'Ana Torres',
          fecha: new Date('2024-01-12')
        },
        {
          id: 5,
          nombre: 'Libro: Cien años de soledad',
          descripcion: 'Edición especial, nuevo',
          precio: 25,
          categoria: 'Libros',
          estado: 'APROBADO',
          imagenUrl: 'https://via.placeholder.com/300x200/f59e0b/ffffff?text=Libro',
          vendedor: 'Pedro Sánchez',
          fecha: new Date('2024-01-11')
        },
        {
          id: 6,
          nombre: 'Bicicleta Montaña',
          descripcion: '21 velocidades, suspensión',
          precio: 320,
          categoria: 'Deportes',
          estado: 'APROBADO',
          imagenUrl: 'https://via.placeholder.com/300x200/ef4444/ffffff?text=Bicicleta',
          vendedor: 'Laura Gómez',
          fecha: new Date('2024-01-10')
        },
        // AÑADIR MÁS PRODUCTOS DE ROPA para que funcione el filtro
        {
          id: 7,
          nombre: 'Camiseta Nike',
          descripcion: 'Talla M, color negro',
          precio: 25,
          categoria: 'Ropa',
          estado: 'APROBADO',
          imagenUrl: 'https://via.placeholder.com/300x200/8b5cf6/ffffff?text=Camiseta',
          vendedor: 'Carlos Ruiz',
          fecha: new Date('2024-01-13')
        },
        {
          id: 8,
          nombre: 'Jeans Levi\'s',
          descripcion: 'Talla 32, azul claro',
          precio: 45,
          categoria: 'Ropa',
          estado: 'APROBADO',
          imagenUrl: 'https://via.placeholder.com/300x200/3b82f6/ffffff?text=Jeans',
          vendedor: 'Ana Torres',
          fecha: new Date('2024-01-12')
        }
      ];

      this.productosFiltrados = [...this.productos];
      this.totalProductos = this.productos.length;
      this.loading = false;

      // PUNTO 4: Si hay categoría filtro, aplicarla
      if (this.categoriaFiltro) {
        this.aplicarFiltroCategoria();
      } else {
        this.aplicarFiltros();
      }
    }, 800);
  }

  // PUNTO 4: Método específico para filtrar por categoría desde home
  aplicarFiltroCategoria(): void {
    if (this.categoriaFiltro) {
      // Filtrar los productos por categoría
      this.productosFiltrados = this.productos.filter(
        producto => producto.categoria === this.categoriaFiltro
      );
      this.totalProductos = this.productosFiltrados.length;

      // También actualizar el filtro en el formulario
      this.filtros.categoria = this.categoriaFiltro;
    } else {
      // Mostrar todos si no hay filtro
      this.productosFiltrados = [...this.productos];
      this.totalProductos = this.productos.length;
    }
  }

  // Método de filtros general (para el Punto 5)
  aplicarFiltros() {
    let filtrados = [...this.productos];

    // Filtrar por búsqueda (Punto 5)
    if (this.filtros.busqueda) {
      const busqueda = this.filtros.busqueda.toLowerCase();
      filtrados = filtrados.filter(p =>
        p.nombre.toLowerCase().includes(busqueda) ||
        p.descripcion.toLowerCase().includes(busqueda) ||
        p.vendedor.toLowerCase().includes(busqueda)
      );
    }

    // Filtrar por categoría (Punto 5)
    if (this.filtros.categoria) {
      filtrados = filtrados.filter(p =>
        p.categoria === this.filtros.categoria
      );
    }

    // ELIMINADO: Filtros de precio, estado (Punto 5)

    // Ordenar (se mantiene pero se simplificará en HTML)
    switch (this.filtros.orden) {
      case 'precio-asc':
        filtrados.sort((a, b) => a.precio - b.precio);
        break;
      case 'precio-desc':
        filtrados.sort((a, b) => b.precio - a.precio);
        break;
      case 'nombre':
        filtrados.sort((a, b) => a.nombre.localeCompare(b.nombre));
        break;
      case 'recientes':
        filtrados.sort((a, b) => b.fecha.getTime() - a.fecha.getTime());
        break;
    }

    this.productosFiltrados = filtrados;
    this.totalProductos = filtrados.length;

    // Actualizar categoriaFiltro si estamos filtrando por categoría
    if (this.filtros.categoria) {
      this.categoriaFiltro = this.filtros.categoria;
    } else {
      this.categoriaFiltro = '';
    }
  }

  // PUNTO 5: Limpiar filtros (solo búsqueda y categoría)
  limpiarFiltros() {
    this.filtros = {
      busqueda: '',
      categoria: '',
      orden: 'recientes'
    };
    this.categoriaFiltro = '';
    this.aplicarFiltros();
  }

  agregarAlCarrito(producto: Producto) {
    // Obtener carrito actual
    let carrito = JSON.parse(localStorage.getItem('tata_carrito') || '[]');

    // Buscar si ya existe
    const itemIndex = carrito.findIndex((item: any) => item.id === producto.id);

    if (itemIndex > -1) {
      // Incrementar cantidad
      carrito[itemIndex].cantidad += 1;
    } else {
      // Agregar nuevo
      carrito.push({
        ...producto,
        cantidad: 1
      });
    }

    // Guardar
    localStorage.setItem('tata_carrito', JSON.stringify(carrito));

    // Actualizar contador en header (simulación)
    alert(`¡${producto.nombre} agregado al carrito!`);

    // Recargar página para actualizar contador
    window.location.reload();
  }
}
