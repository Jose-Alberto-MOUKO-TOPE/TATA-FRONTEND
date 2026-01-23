// src/app/services/admin.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  obtenerEstadisticas(): Observable<any> {
    return this.http.get(`${this.apiUrl}/admin/estadisticas`);
  }

  obtenerConfigSlots(): Observable<any> {
    return this.http.get(`${this.apiUrl}/configuracion/slots`);
  }

  actualizarSlotsCategoria(categoria: string, slotsMaximos: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/configuracion/slots/${categoria}?slotsMaximos=${slotsMaximos}`, {});
  }

  // Otros métodos admin...
}
