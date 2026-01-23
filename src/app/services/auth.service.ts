// src/app/services/auth.service.ts - CORREGIDO
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';

export interface Usuario {
  id?: number;
  nombre: string;
  email: string;
  rol: 'CLIENTE' | 'VENDEDOR' | 'ADMIN';
  activo: boolean;
  fechaRegistro?: Date;
  telefono?: string;
  direccion?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api';
  private usuarioSubject = new BehaviorSubject<Usuario | null>(null);
  public usuario$ = this.usuarioSubject.asObservable();
  public currentUser$ = this.usuarioSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    const usuarioGuardado = localStorage.getItem('tata_usuario');
    if (usuarioGuardado) {
      try {
        const user = JSON.parse(usuarioGuardado);
        this.usuarioSubject.next(user);
      } catch (e) {
        localStorage.removeItem('tata_usuario');
      }
    }
  }

  login(credenciales: { email: string, password: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/login`, credenciales).pipe(
      tap((respuesta: any) => {
        if (respuesta.token && respuesta.usuario) {
          localStorage.setItem('tata_token', respuesta.token);
          localStorage.setItem('tata_usuario', JSON.stringify(respuesta.usuario));
          this.usuarioSubject.next(respuesta.usuario);
        }
      })
    );
  }

  loginOld(email: string, password: string): Observable<any> {
    return new Observable(observer => {
      setTimeout(() => {
        let user: Usuario;
        if (email === 'vendedor@demo.com') {
          user = {
            id: 2,
            nombre: 'Vendedor Demo',
            email: email,
            rol: 'VENDEDOR',
            activo: true
          };
        } else if (email === 'admin@demo.com') {
          user = {
            id: 3,
            nombre: 'Admin Demo',
            email: email,
            rol: 'ADMIN',
            activo: true
          };
        } else {
          user = {
            id: 1,
            nombre: 'Cliente Demo',
            email: email,
            rol: 'CLIENTE',
            activo: true
          };
        }
        localStorage.setItem('tata_usuario', JSON.stringify(user));
        this.usuarioSubject.next(user);
        observer.next({ user });
        observer.complete();
      }, 500);
    });
  }

  registrar(usuarioData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/registro`, usuarioData);
  }

  logout(): void {
    localStorage.removeItem('tata_token');
    localStorage.removeItem('tata_usuario');
    this.usuarioSubject.next(null);
    this.router.navigate(['/']);
  }

  estaAutenticado(): boolean {
    return !!localStorage.getItem('tata_token') || !!localStorage.getItem('tata_usuario');
  }

  getUsuarioActual(): Usuario | null {
    return this.usuarioSubject.value;
  }

  getCurrentUser(): Usuario | null {
    return this.getUsuarioActual();
  }

  getToken(): string | null {
    return localStorage.getItem('tata_token');
  }

  esCliente(): boolean {
    const usuario = this.getUsuarioActual();
    return !!usuario && usuario.rol === 'CLIENTE';
  }

  esVendedor(): boolean {
    const usuario = this.getUsuarioActual();
    return !!usuario && usuario.rol === 'VENDEDOR';
  }

  esAdmin(): boolean {
    const usuario = this.getUsuarioActual();
    return !!usuario && usuario.rol === 'ADMIN';
  }

  hasRole(role: string): boolean {
    const user = this.getUsuarioActual();
    return user ? user.rol === role : false;
  }

  isAuthenticated(): boolean {
    return this.estaAutenticado();
  }

  setCurrentUser(user: Usuario): void {
    localStorage.setItem('tata_usuario', JSON.stringify(user));
    this.usuarioSubject.next(user);
  }
}
