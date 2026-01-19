import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';

export interface Usuario {
  id?: number;
  nombre: string;
  email: string;
  rol: 'CLIENTE' | 'VENDEDOR' | 'ADMIN';
  activo: boolean;
  fechaRegistro?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/auth';
  private currentUserSubject = new BehaviorSubject<Usuario | null>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {
    // Cargar usuario desde localStorage al iniciar
    this.loadStoredUser();
  }

  private loadStoredUser(): void {
    const savedUser = localStorage.getItem('tata_usuario');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        this.currentUserSubject.next(user);
      } catch (e) {
        console.error('Error parsing stored user:', e);
        localStorage.removeItem('tata_usuario');
      }
    }
  }

  // Login simulado (luego se conectará al backend)
  login(email: string, password: string): Observable<any> {
    return new Observable(observer => {
      setTimeout(() => {
        let user: Usuario;

        // Simular diferentes usuarios según el email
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

        this.setCurrentUser(user);
        observer.next({ user });
        observer.complete();
      }, 500);
    });
  }

  // Registro simulado
  registrar(usuario: Usuario): Observable<any> {
    return new Observable(observer => {
      setTimeout(() => {
        const newUser: Usuario = {
          ...usuario,
          id: Date.now(),
          activo: true
        };

        this.setCurrentUser(newUser);
        observer.next({ user: newUser });
        observer.complete();
      }, 500);
    });
  }

  // Guardar sesión
  setCurrentUser(user: Usuario): void {
    localStorage.setItem('tata_usuario', JSON.stringify(user));
    this.currentUserSubject.next(user);
  }

  // Cerrar sesión
  logout(): void {
    localStorage.removeItem('tata_usuario');
    this.currentUserSubject.next(null);
  }

  // Obtener usuario actual (sincrónico)
  getCurrentUser(): Usuario | null {
    return this.currentUserSubject.value;
  }

  // Verificar si está autenticado
  isAuthenticated(): boolean {
    return this.getCurrentUser() !== null;
  }

  // Verificar rol
  hasRole(role: string): boolean {
    const user = this.getCurrentUser();
    return user ? user.rol === role : false;
  }
}
