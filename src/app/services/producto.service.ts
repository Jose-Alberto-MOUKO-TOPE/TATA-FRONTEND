// src/app/services/producto.service.ts - VERSIÓN CORREGIDA
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  // Subir imagen
  subirImagen(formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/articulos/upload-image`, formData);
  }

  // Crear producto con imagen (archivo es obligatorio)
  crearProductoConImagen(productoData: any, archivoImagen: File): Observable<any> {
    const formData = new FormData();
    formData.append('nombre', productoData.nombre);
    formData.append('descripcion', productoData.descripcion);
    formData.append('precio', productoData.precio.toString());
    formData.append('cantidad', productoData.cantidad.toString());
    formData.append('categoria', productoData.categoria);
    formData.append('vendedorId', productoData.vendedorId.toString());
    formData.append('imagenFile', archivoImagen);

    return this.http.post(`${this.apiUrl}/articulos/con-imagen`, formData);
  }

  // Crear producto normal (sin imagen subida)
  crearProducto(productoData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/articulos`, productoData);
  }

  // Obtener slots disponibles
  obtenerSlotsDisponibles(categoria: string, vendedorId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/configuracion/slots/disponibles/${categoria}/${vendedorId}`);
  }

  // Métodos básicos de productos
  obtenerProductos(): Observable<any> {
    return this.http.get(`${this.apiUrl}/productos`);
  }

  obtenerProductoPorId(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/productos/${id}`);
  }
}
