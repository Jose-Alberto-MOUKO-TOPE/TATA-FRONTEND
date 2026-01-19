import { Usuario } from "./usuario.model";

export interface Producto {
  id?: number;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: Categoria;
  estado: 'PENDIENTE' | 'APROBADO' | 'RECHAZADO';
  motivoRechazo?: string;
  vendedor: Vendedor;
  fechaCreacion?: Date;
  imagenUrl?: string;          // ← Nueva
  stock?: number;              // ← Nueva
  condicion?: string;          // ← Nueva
  ubicacion?: string;          // ← Nueva
  envioGratis?: boolean;       // ← Nueva
}

export interface Categoria {
  id?: number;
  nombre: string;
  descripcion: string;
  estado: 'PENDIENTE' | 'APROBADO' | 'RECHAZADO';
  slotsDisponibles: number;
  icono?: string;
  imagenUrl?: string;          // ← Nueva
}

export interface Vendedor {
  id?: number;
  usuario: Usuario;
  descripcion?: string;
  rating?: number;
  slotsUsados?: number;
  productosVendidos?: number;  // ← Nueva
  fechaRegistro?: Date;        // ← Nueva
}


export interface ProductoVendedor extends Producto {
  articulosCount?: number;
  puedePublicar?: boolean;
}

export interface EstadisticasVendedor {
  totalProductos: number;
  productosAprobados: number;
  productosPendientes: number;
  productosRechazados: number;
  totalArticulos: number;
  articulosVendidos: number;
  articulosDisponibles: number;
  slotsTotales: number;
  slotsUsados: number;
  slotsDisponibles: number;
  ingresosTotales: number;
  ratingPromedio?: number;
}
