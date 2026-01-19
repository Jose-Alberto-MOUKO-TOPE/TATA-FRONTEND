export interface Usuario {
  id?: number;
  nombre: string;
  email: string;
  password?: string;
  rol: 'CLIENTE' | 'VENDEDOR' | 'ADMIN';
  activo: boolean;
  fechaRegistro?: Date;
}

export interface Cliente {
  id?: number;
  usuario: Usuario;
  direccion?: string;
  telefono?: string;
}

export interface Vendedor {
  id?: number;
  usuario: Usuario;
  descripcion?: string;
  rating?: number;
  slotsUsados?: number;
}


export interface EstadisticasAdmin {
  totalUsuarios: number;
  totalVendedores: number;
  totalClientes: number;
  totalProductos: number;
  productosPendientes: number;
  categoriasPendientes: number;
  ventasTotales: number;
  ingresosPlataforma: number;
  slotsConfigurados: number;
}

export interface ProductoPendiente {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: string;
  vendedor: string;
  vendedorId: number;
  fechaCreacion: Date;
  motivoRechazo?: string;
}

export interface CategoriaPendiente {
  id: number;
  nombre: string;
  descripcion: string;
  creador: string;
  fechaSolicitud: Date;
  slotsRecomendados: number;
}
