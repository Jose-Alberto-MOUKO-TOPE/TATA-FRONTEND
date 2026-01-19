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

  categorias = [
    { id: 1, nombre: 'Electrónica' },
    { id: 2, nombre: 'Ropa' },
    { id: 3, nombre: 'Hogar' },
    { id: 4, nombre: 'Deportes' },
    { id: 5, nombre: 'Libros' },
    { id: 6, nombre: 'Juguetes' }
  ];

  filtros = {
    busqueda: '',
    categoria: '',
    minPrecio: 0,
    maxPrecio: 1000,
    estado: '',
    orden: 'recientes'
  };

  loading = false;
  totalProductos = 0;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.cargarProductos();

    // Escuchar parámetros de búsqueda
    this.route.queryParams.subscribe(params => {
      if (params['busqueda']) {
        this.filtros.busqueda = params['busqueda'];
      }
      if (params['categoria']) {
        this.filtros.categoria = params['categoria'];
      }
      this.aplicarFiltros();
    });
  }

  cargarProductos() {
    this.loading = true;

    // Simulación de productos
    setTimeout(() => {
      this.productos = [
        {
          id: 1,
          nombre: 'iPhone 13 Pro',
          descripcion: 'Teléfono en excelente estado, 256GB',
          precio: 699,
          categoria: 'Electrónica',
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
          categoria: 'Electrónica',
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
        }
      ];

      this.productosFiltrados = [...this.productos];
      this.totalProductos = this.productos.length;
      this.loading = false;
      this.aplicarFiltros();
    }, 800);
  }

  aplicarFiltros() {
    let filtrados = [...this.productos];

    // Filtrar por búsqueda
    if (this.filtros.busqueda) {
      const busqueda = this.filtros.busqueda.toLowerCase();
      filtrados = filtrados.filter(p =>
        p.nombre.toLowerCase().includes(busqueda) ||
        p.descripcion.toLowerCase().includes(busqueda) ||
        p.vendedor.toLowerCase().includes(busqueda)
      );
    }

    // Filtrar por categoría
    if (this.filtros.categoria) {
      filtrados = filtrados.filter(p =>
        p.categoria === this.filtros.categoria
      );
    }

    // Filtrar por precio
    filtrados = filtrados.filter(p =>
      p.precio >= this.filtros.minPrecio &&
      p.precio <= this.filtros.maxPrecio
    );

    // Filtrar por estado
    if (this.filtros.estado) {
      filtrados = filtrados.filter(p =>
        p.estado === this.filtros.estado
      );
    }

    // Ordenar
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
  }

  limpiarFiltros() {
    this.filtros = {
      busqueda: '',
      categoria: '',
      minPrecio: 0,
      maxPrecio: 1000,
      estado: '',
      orden: 'recientes'
    };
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
