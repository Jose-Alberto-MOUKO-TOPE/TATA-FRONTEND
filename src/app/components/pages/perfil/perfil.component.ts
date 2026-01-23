// src/app/components/pages/perfil/perfil.component.ts - CORREGIDO
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AuthService, Usuario } from '../../../services/auth.service';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './perfil.component.html',
  styleUrls: ['./perfil.component.css']
})
export class PerfilComponent implements OnInit {
  usuarioActual: Usuario | null = null;
  perfil: any = {
    nombre: '',
    email: '',
    telefono: '',
    direccion: '',
    rol: 'CLIENTE',
    activo: true,
    estadisticas: {
      fechaRegistro: new Date(),
      comprasRealizadas: 0,
      ventasRealizadas: 0,
      ultimoAcceso: new Date()
    }
  };

  roles: { [key: string]: string } = {
    'CLIENTE': 'Cliente',
    'VENDEDOR': 'Vendedor',
    'ADMIN': 'Administrador'
  };

  modoEdicion: boolean = false;
  mensajeExito: string = '';
  mensajeError: string = '';
  loading: boolean = false;

  cambioPassword = {
    passwordActual: '',
    nuevoPassword: '',
    confirmarPassword: ''
  };

  constructor(private authService: AuthService) {}

  ngOnInit() {
    const usuarioActual = this.authService.getUsuarioActual();
    if (usuarioActual) {
      this.usuarioActual = usuarioActual;
      this.cargarPerfil(usuarioActual);
    }
  }

  cargarPerfil(usuario: Usuario) {
    this.loading = true;

    setTimeout(() => {
      this.perfil = {
        nombre: usuario.nombre || '',
        email: usuario.email || '',
        telefono: usuario.telefono || '',
        direccion: usuario.direccion || '',
        rol: usuario.rol || 'CLIENTE',
        activo: usuario.activo || true,
        estadisticas: {
          fechaRegistro: usuario.fechaRegistro || new Date('2024-01-01'),
          comprasRealizadas: usuario.rol === 'CLIENTE' ? 12 : 0,
          ventasRealizadas: usuario.rol === 'VENDEDOR' ? 45 : 0,
          ultimoAcceso: new Date()
        }
      };
      this.loading = false;
    }, 500);
  }

  formatearFecha(fecha: Date): string {
    if (!fecha) return '';
    return fecha.toLocaleDateString('es-ES');
  }

  habilitarEdicion(): void {
    this.modoEdicion = true;
  }

  cancelarEdicion(): void {
    this.modoEdicion = false;
    this.cargarPerfil(this.usuarioActual!);
  }

  guardarPerfil(): void {
    if (!this.usuarioActual) return;

    this.loading = true;
    this.mensajeExito = '';
    this.mensajeError = '';

    setTimeout(() => {
      const usuarioActualizado: Usuario = {
        ...this.usuarioActual!,
        nombre: this.perfil.nombre,
        email: this.perfil.email,
        telefono: this.perfil.telefono,
        direccion: this.perfil.direccion
      };

      this.authService.setCurrentUser(usuarioActualizado);
      this.usuarioActual = usuarioActualizado;
      this.modoEdicion = false;
      this.loading = false;
      this.mensajeExito = 'Perfil actualizado correctamente';
    }, 1000);
  }

  cambiarPassword(): void {
    if (!this.cambioPassword.nuevoPassword || this.cambioPassword.nuevoPassword.length < 6) {
      this.mensajeError = 'La nueva contraseña debe tener al menos 6 caracteres';
      return;
    }

    if (this.cambioPassword.nuevoPassword !== this.cambioPassword.confirmarPassword) {
      this.mensajeError = 'Las contraseñas no coinciden';
      return;
    }

    this.loading = true;
    this.mensajeExito = '';
    this.mensajeError = '';

    setTimeout(() => {
      this.cambioPassword = {
        passwordActual: '',
        nuevoPassword: '',
        confirmarPassword: ''
      };
      this.loading = false;
      this.mensajeExito = 'Contraseña cambiada correctamente';
    }, 1000);
  }

  eliminarCuenta(): void {
    if (confirm('¿Estás seguro de eliminar tu cuenta? Esta acción no se puede deshacer.')) {
      this.loading = true;
      setTimeout(() => {
        this.authService.logout();
        this.loading = false;
      }, 1000);
    }
  }

  getTiempoRegistro(): string {
    const fechaRegistro = this.perfil.estadisticas.fechaRegistro;
    if (!fechaRegistro) return 'Reciente';

    const diffMs = new Date().getTime() - new Date(fechaRegistro).getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays < 30) {
      return `${diffDays} días`;
    } else if (diffDays < 365) {
      const meses = Math.floor(diffDays / 30);
      return `${meses} ${meses === 1 ? 'mes' : 'meses'}`;
    } else {
      const anos = Math.floor(diffDays / 365);
      return `${anos} ${anos === 1 ? 'año' : 'años'}`;
    }
  }
}
