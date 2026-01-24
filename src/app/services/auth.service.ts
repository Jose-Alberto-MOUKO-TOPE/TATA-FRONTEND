import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Router } from '@angular/router';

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

  // BehaviorSubjects para autenticación y roles
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.hasToken());
  private userRoleSubject = new BehaviorSubject<string | null>(this.getStoredRole());
  private userIdSubject = new BehaviorSubject<number | null>(this.getStoredUserId());

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    this.initializeUser();
  }

  // Observables públicos
  get isAuthenticated$(): Observable<boolean> {
    return this.isAuthenticatedSubject.asObservable();
  }

  get userRole$(): Observable<string | null> {
    return this.userRoleSubject.asObservable();
  }

  get userId$(): Observable<number | null> {
    return this.userIdSubject.asObservable();
  }

  // Métodos síncronos
  isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }

  getUserRole(): string | null {
    return this.userRoleSubject.value;
  }

  getUserId(): number | null {
    return this.userIdSubject.value;
  }

  private initializeUser(): void {
    const usuarioGuardado = localStorage.getItem('tata_usuario');
    if (usuarioGuardado) {
      try {
        const user = JSON.parse(usuarioGuardado);
        this.usuarioSubject.next(user);
        this.isAuthenticatedSubject.next(true);
        this.userRoleSubject.next(user.rol);
        this.userIdSubject.next(user.id || null);
      } catch (e) {
        this.clearLocalStorage();
      }
    }
  }

  private hasToken(): boolean {
    return !!localStorage.getItem('tata_token');
  }

  private getStoredRole(): string | null {
    const usuario = localStorage.getItem('tata_usuario');
    if (usuario) {
      try {
        const user = JSON.parse(usuario);
        return user.rol || null;
      } catch {
        return null;
      }
    }
    return null;
  }

  private getStoredUserId(): number | null {
    const usuario = localStorage.getItem('tata_usuario');
    if (usuario) {
      try {
        const user = JSON.parse(usuario);
        return user.id || null;
      } catch {
        return null;
      }
    }
    return null;
  }

  login(credenciales: { email: string, password: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/login`, credenciales).pipe(
      tap((respuesta: any) => {
        if (respuesta.token && respuesta.usuario) {
          this.saveAuthData(respuesta.token, respuesta.usuario);
        }
      })
    );
  }

  private saveAuthData(token: string, usuario: any): void {
    localStorage.setItem('tata_token', token);
    localStorage.setItem('tata_usuario', JSON.stringify(usuario));

    this.usuarioSubject.next(usuario);
    this.isAuthenticatedSubject.next(true);
    this.userRoleSubject.next(usuario.rol);
    this.userIdSubject.next(usuario.id || null);
  }

  // Método login para compatibilidad
  loginWithCredentials(email: string, password: string): Observable<any> {
    return this.login({ email, password });
  }

  // Método de login simulado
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

        const fakeToken = 'fake_token_' + Date.now();
        this.saveAuthData(fakeToken, user);

        observer.next({
          token: fakeToken,
          usuario: user,
          success: true
        });
        observer.complete();
      }, 500);
    });
  }

  registrar(usuarioData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/registro`, usuarioData).pipe(
      tap((respuesta: any) => {
        if (respuesta.token && respuesta.usuario) {
          this.saveAuthData(respuesta.token, respuesta.usuario);
        }
      })
    );
  }

// En auth.service.ts, asegúrate que logout sea:
// En tu auth.service.ts, reemplaza el método logout con:

// SOLO REEMPLAZA EL MÉTODO logout (el resto igual):

  logout(): void {
    console.log('Ejecutando logout...');

    // 1. Limpiar localStorage específico
    const keysToRemove = [
      'tata_token',
      'tata_usuario',
      'clienteData',
      'vendedorData',
      'adminData',
      'authToken',
      'userRole',
      'userId'
    ];

    keysToRemove.forEach(key => localStorage.removeItem(key));

    // 2. Resetear Subjects
    this.usuarioSubject.next(null);
    this.isAuthenticatedSubject.next(false);
    this.userRoleSubject.next(null);
    this.userIdSubject.next(null);

    // 3. Redirigir inmediatamente
    this.router.navigate(['/home']).then(() => {
      console.log('Redirigido exitosamente a home');
      // Forzar recarga de componentes
      setTimeout(() => {
        window.dispatchEvent(new Event('storage'));
      }, 100);
    });
  }

  private clearLocalStorage(): void {
    const keys = [
      'tata_token',
      'tata_usuario',
      'clienteData',
      'vendedorData',
      'adminData'
    ];

    keys.forEach(key => localStorage.removeItem(key));
  }

  private resetSubjects(): void {
    this.usuarioSubject.next(null);
    this.isAuthenticatedSubject.next(false);
    this.userRoleSubject.next(null);
    this.userIdSubject.next(null);
  }

  // Método auxiliar para obtener datos específicos del usuario
  getUserData(): any {
    const user = this.getUsuarioActual();
    if (!user) return null;

    return {
      id: user.id,
      nombre: user.nombre,
      email: user.email,
      rol: user.rol,
      activo: user.activo
    };
  }

  // Métodos de verificación de autenticación
  estaAutenticado(): boolean {
    return this.isAuthenticated();
  }

  getIsAuthenticatedSubject(): BehaviorSubject<boolean> {
    return this.isAuthenticatedSubject;
  }

  getUserRoleSubject(): BehaviorSubject<string | null> {
    return this.userRoleSubject;
  }

  getUserIdSubject(): BehaviorSubject<number | null> {
    return this.userIdSubject;
  }

  // Métodos para obtener usuario
  getUsuarioActual(): Usuario | null {
    return this.usuarioSubject.value;
  }

  getCurrentUser(): Usuario | null {
    return this.getUsuarioActual();
  }

  // Método para establecer usuario
  setCurrentUser(user: Usuario): void {
    const fakeToken = 'set_user_token_' + Date.now();
    this.saveAuthData(fakeToken, user);
  }

  // Método para obtener token
  getToken(): string | null {
    return localStorage.getItem('tata_token');
  }

  // Métodos de verificación de roles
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

  // Métodos para obtener perfil según rol
  getClienteData(clienteId: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/clientes/${clienteId}`);
  }

  getVendedorData(vendedorId: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/vendedores/${vendedorId}`);
  }

  getAdminData(adminId: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/admins/${adminId}`);
  }

  // Método genérico para obtener perfil según rol
  getPerfilUsuario(): Observable<any> {
    const userId = this.getUserId();
    const userRole = this.getUserRole();

    if (!userId || !userRole) {
      throw new Error('Usuario no autenticado');
    }

    switch(userRole) {
      case 'CLIENTE':
        return this.getClienteData(userId);
      case 'VENDEDOR':
        return this.getVendedorData(userId);
      case 'ADMIN':
        return this.getAdminData(userId);
      default:
        throw new Error(`Rol no soportado: ${userRole}`);
    }
  }

  // Nuevo método para forzar actualización de usuario
  refreshUserData(updatedUser: Usuario): void {
    const currentToken = this.getToken();
    if (currentToken && updatedUser) {
      localStorage.setItem('tata_usuario', JSON.stringify(updatedUser));
      this.usuarioSubject.next(updatedUser);
      this.userRoleSubject.next(updatedUser.rol);
      this.userIdSubject.next(updatedUser.id || null);
    }
  }

  // Método para obtener datos del usuario actual (síncrono) - compatibilidad
  getUsuarioActualSync(): any {
    const token = this.getToken();
    const user = this.getUsuarioActual();

    if (!token || !user) {
      return null;
    }

    return {
      token: token,
      usuario: user,
      rol: user.rol,
      id: user.id
    };
  }
}
