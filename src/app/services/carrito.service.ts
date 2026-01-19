import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface ItemCarrito {
  id: number;
  productoId: number;
  nombre: string;
  descripcion: string;
  precio: number;
  cantidad: number;
  imagenUrl?: string;
  vendedorId: number;
  vendedorNombre: string;
  categoria: string;
  disponible: boolean;
}

export interface ResumenCarrito {
  subtotal: number;
  envio: number;
  descuento: number;
  total: number;
  itemsCount: number;
}

@Injectable({
  providedIn: 'root'
})
export class CarritoService {
  private carritoSubject = new BehaviorSubject<ItemCarrito[]>([]);
  private storageKey = 'tata_carrito';

  constructor() {
    this.cargarCarrito();
  }

  private cargarCarrito(): void {
    try {
      const carritoGuardado = localStorage.getItem(this.storageKey);
      if (carritoGuardado) {
        const carrito = JSON.parse(carritoGuardado);
        this.carritoSubject.next(carrito);
      }
    } catch (error) {
      console.error('Error cargando carrito:', error);
      this.carritoSubject.next([]);
    }
  }

  private guardarCarrito(carrito: ItemCarrito[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(carrito));
    this.carritoSubject.next(carrito);
  }

  // Obtener carrito como observable
  getCarrito(): Observable<ItemCarrito[]> {
    return this.carritoSubject.asObservable();
  }

  // Obtener carrito actual (sincrónico)
  getCarritoActual(): ItemCarrito[] {
    return this.carritoSubject.value;
  }

  // Agregar producto al carrito
  agregarProducto(producto: Omit<ItemCarrito, 'id' | 'cantidad'>, cantidad: number = 1): void {
    const carritoActual = this.getCarritoActual();
    const itemExistente = carritoActual.find(item => item.productoId === producto.productoId);

    if (itemExistente) {
      // Actualizar cantidad si ya existe
      itemExistente.cantidad += cantidad;
      this.guardarCarrito([...carritoActual]);
    } else {
      // Agregar nuevo item
      const nuevoItem: ItemCarrito = {
        id: Date.now(), // ID temporal
        ...producto,
        cantidad
      };
      this.guardarCarrito([...carritoActual, nuevoItem]);
    }
  }

  // Eliminar producto del carrito
  eliminarProducto(id: number): void {
    const carritoActual = this.getCarritoActual();
    const nuevoCarrito = carritoActual.filter(item => item.id !== id);
    this.guardarCarrito(nuevoCarrito);
  }

  // Actualizar cantidad
  actualizarCantidad(id: number, cantidad: number): void {
    if (cantidad < 1) {
      this.eliminarProducto(id);
      return;
    }

    const carritoActual = this.getCarritoActual();
    const nuevoCarrito = carritoActual.map(item => {
      if (item.id === id) {
        return { ...item, cantidad };
      }
      return item;
    });
    this.guardarCarrito(nuevoCarrito);
  }

  // Vaciar carrito
  vaciarCarrito(): void {
    this.guardarCarrito([]);
  }

  // Obtener total de items
  getTotalItems(): number {
    return this.getCarritoActual().reduce((total, item) => total + item.cantidad, 0);
  }

  // Obtener resumen del carrito
  getResumen(): ResumenCarrito {
    const items = this.getCarritoActual();
    const subtotal = items.reduce((total, item) => total + (item.precio * item.cantidad), 0);
    const envio = subtotal > 50 ? 0 : 4.99; // Envío gratis sobre 50€
    const descuento = subtotal > 100 ? subtotal * 0.10 : 0; // 10% descuento sobre 100€
    const total = subtotal + envio - descuento;

    return {
      subtotal,
      envio,
      descuento,
      total,
      itemsCount: items.length
    };
  }

  // Calcular ahorro por descuento
  getAhorro(): number {
    const resumen = this.getResumen();
    return resumen.descuento;
  }

  // Verificar si un producto ya está en el carrito
  estaEnCarrito(productoId: number): boolean {
    return this.getCarritoActual().some(item => item.productoId === productoId);
  }

  // Obtener cantidad de un producto específico
  getCantidadProducto(productoId: number): number {
    const item = this.getCarritoActual().find(item => item.productoId === productoId);
    return item ? item.cantidad : 0;
  }
}
