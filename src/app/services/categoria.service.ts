import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Categoria } from '../models/producto.model';

@Injectable({
  providedIn: 'root'
})
export class CategoriaService {
  private apiUrl = 'http://localhost:8080/api/categorias';

  constructor(private http: HttpClient) {}

  // Obtener todas las categorías
  getCategorias(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(this.apiUrl);
  }

  // Obtener categorías aprobadas
  getCategoriasAprobadas(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(`${this.apiUrl}/aprobadas`);
  }

  // Obtener categoría por ID
  getCategoria(id: number): Observable<Categoria> {
    return this.http.get<Categoria>(`${this.apiUrl}/${id}`);
  }

  // Aprobar categoría (admin)
  aprobarCategoria(id: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/aprobar`, {});
  }
}
