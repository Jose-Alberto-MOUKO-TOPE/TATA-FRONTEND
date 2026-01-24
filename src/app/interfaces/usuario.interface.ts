export interface Usuario {
  id: number;
  email: string;
  rol: 'CLIENTE' | 'VENDEDOR' | 'ADMIN';
  nombre?: string;
  fechaRegistro?: Date;
}

export interface Cliente extends Usuario {
  direccion?: string;
  telefono?: string;
}

export interface Vendedor extends Usuario {
  tienda?: string;
  telefono?: string;
  rating?: number;
}

export interface Administrador extends Usuario {
  departamento?: string;
}
