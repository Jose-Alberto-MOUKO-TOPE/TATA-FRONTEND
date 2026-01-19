import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService, Usuario } from '../../../services/auth.service';

interface PerfilUsuario extends Usuario {
  telefono?: string;
  direccion?: string;
  ciudad?: string;
  codigoPostal?: string;
  pais?: string;
  fechaNacimiento?: Date;
  preferencias: {
    notificacionesEmail: boolean;
    notificacionesPush: boolean;
    newsletter: boolean;
    privacidadPerfil: 'publico' | 'privado' | 'solo_amigos';
  };
  estadisticas: {
    productosComprados: number;
    productosVendidos: number;
    articulosFavoritos: number;
    fechaRegistro: Date;
    ultimoAcceso: Date;
  };
}

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './perfil.component.html',
  styleUrls: ['./perfil.component.css']
})
export class PerfilComponent implements OnInit {
  // Estados de la página
  activeTab: 'informacion' | 'seguridad' | 'preferencias' | 'estadisticas' = 'informacion';
  modoEdicion = false;
  loading = false;
  mensajeExito = '';
  mensajeError = '';

  // Datos del perfil
  perfil: PerfilUsuario = {
    id: 0,
    nombre: '',
    email: '',
    rol: 'CLIENTE',
    activo: true,
    telefono: '',
    direccion: '',
    ciudad: '',
    codigoPostal: '',
    pais: 'España',
    fechaNacimiento: undefined,
    preferencias: {
      notificacionesEmail: true,
      notificacionesPush: true,
      newsletter: false,
      privacidadPerfil: 'publico'
    },
    estadisticas: {
      productosComprados: 0,
      productosVendidos: 0,
      articulosFavoritos: 0,
      fechaRegistro: new Date(),
      ultimoAcceso: new Date()
    }
  };

  // Para cambio de contraseña
  cambioPassword = {
    passwordActual: '',
    nuevoPassword: '',
    confirmarPassword: ''
  };

  // Países para select
  paises = ['España', 'Portugal', 'Francia', 'Italia', 'Alemania', 'Reino Unido', 'Otro'];

  // Roles (solo lectura)
  roles = {
    CLIENTE: 'Cliente',
    VENDEDOR: 'Vendedor',
    ADMIN: 'Administrador'
  };

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.cargarPerfil();
  }

  cargarPerfil() {
    this.loading = true;

    // Obtener usuario actual del AuthService
    const usuarioActual = this.authService.getCurrentUser();

    if (!usuarioActual) {
      this.router.navigate(['/login']);
      return;
    }

    // Simular carga de datos del perfil
    setTimeout(() => {
      // Datos de ejemplo basados en el usuario actual
      this.perfil = {
        id: usuarioActual.id,
        nombre: usuarioActual.nombre,
        email: usuarioActual.email,
        rol: usuarioActual.rol,
        activo: usuarioActual.activo,
        telefono: '+34 612 345 678',
        direccion: 'Calle Ejemplo, 123',
        ciudad: 'Madrid',
        codigoPostal: '28001',
        pais: 'España',
        fechaNacimiento: new Date('1990-01-01'),
        preferencias: {
          notificacionesEmail: true,
          notificacionesPush: true,
          newsletter: false,
          privacidadPerfil: 'publico'
        },
        estadisticas: {
          productosComprados: usuarioActual.rol === 'CLIENTE' ? 12 : 0,
          productosVendidos: usuarioActual.rol === 'VENDEDOR' ? 24 : 0,
          articulosFavoritos: 8,
          fechaRegistro: new Date('2024-01-01'),
          ultimoAcceso: new Date()
        }
      };

      this.loading = false;
    }, 500);
  }

  cambiarTab(tab: 'informacion' | 'seguridad' | 'preferencias' | 'estadisticas') {
    this.activeTab = tab;
    this.modoEdicion = false;
    this.limpiarMensajes();
  }

  habilitarEdicion() {
    this.modoEdicion = true;
    this.limpiarMensajes();
  }

  cancelarEdicion() {
    this.modoEdicion = false;
    this.cargarPerfil(); // Recargar datos originales
    this.limpiarMensajes();
  }

  // Método para actualizar la fecha de nacimiento
  actualizarFechaNacimiento(event: Event): void {
    const target = event.target as HTMLInputElement;
    const value = target.value;
    this.perfil.fechaNacimiento = value ? new Date(value) : undefined;
  }

  guardarPerfil() {
    // Validaciones básicas
    if (!this.perfil.nombre.trim()) {
      this.mensajeError = 'El nombre es obligatorio';
      return;
    }

    if (!this.perfil.email.trim()) {
      this.mensajeError = 'El email es obligatorio';
      return;
    }

    this.loading = true;
    this.mensajeError = '';

    // Simular guardado en backend
    setTimeout(() => {
      // Actualizar usuario en localStorage (simulación)
      localStorage.setItem('tata_usuario', JSON.stringify({
        id: this.perfil.id,
        nombre: this.perfil.nombre,
        email: this.perfil.email,
        rol: this.perfil.rol,
        activo: true
      }));

      // Actualizar en AuthService
      this.authService.setCurrentUser({
        id: this.perfil.id,
        nombre: this.perfil.nombre,
        email: this.perfil.email,
        rol: this.perfil.rol,
        activo: true
      });

      this.mensajeExito = 'Perfil actualizado correctamente';
      this.modoEdicion = false;
      this.loading = false;

      // Limpiar mensaje después de 3 segundos
      setTimeout(() => {
        this.mensajeExito = '';
      }, 3000);
    }, 800);
  }

  cambiarPassword() {
    // Validaciones
    if (!this.cambioPassword.passwordActual) {
      this.mensajeError = 'Debes ingresar tu contraseña actual';
      return;
    }

    if (!this.cambioPassword.nuevoPassword) {
      this.mensajeError = 'Debes ingresar una nueva contraseña';
      return;
    }

    if (this.cambioPassword.nuevoPassword.length < 6) {
      this.mensajeError = 'La nueva contraseña debe tener al menos 6 caracteres';
      return;
    }

    if (this.cambioPassword.nuevoPassword !== this.cambioPassword.confirmarPassword) {
      this.mensajeError = 'Las contraseñas no coinciden';
      return;
    }

    this.loading = true;
    this.mensajeError = '';

    // Simular cambio de contraseña
    setTimeout(() => {
      this.mensajeExito = 'Contraseña cambiada exitosamente';
      this.cambioPassword = {
        passwordActual: '',
        nuevoPassword: '',
        confirmarPassword: ''
      };
      this.loading = false;

      // Limpiar mensaje después de 3 segundos
      setTimeout(() => {
        this.mensajeExito = '';
      }, 3000);
    }, 1000);
  }

  guardarPreferencias() {
    this.loading = true;

    // Simular guardado de preferencias
    setTimeout(() => {
      this.mensajeExito = 'Preferencias guardadas correctamente';
      this.loading = false;

      setTimeout(() => {
        this.mensajeExito = '';
      }, 3000);
    }, 500);
  }

  eliminarCuenta() {
    if (!confirm('¿Estás seguro de eliminar tu cuenta? Esta acción no se puede deshacer.')) {
      return;
    }

    const confirmacion = prompt('Para confirmar, escribe "ELIMINAR"');
    if (confirmacion !== 'ELIMINAR') {
      alert('No se escribió la palabra correcta. Operación cancelada.');
      return;
    }

    this.loading = true;

    // Simular eliminación de cuenta
    setTimeout(() => {
      this.authService.logout();
      localStorage.removeItem('tata_usuario');
      localStorage.removeItem('tata_carrito');

      alert('Tu cuenta ha sido eliminada exitosamente.');
      this.router.navigate(['/']);
    }, 1500);
  }

  exportarDatos() {
    this.loading = true;

    // Simular exportación de datos
    setTimeout(() => {
      const datosExportar = {
        perfil: this.perfil,
        fechaExportacion: new Date().toISOString()
      };

      // Crear archivo JSON para descargar
      const dataStr = JSON.stringify(datosExportar, null, 2);
      const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);

      const exportFileDefaultName = `tata-perfil-${new Date().getTime()}.json`;

      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', exportFileDefaultName);
      linkElement.click();

      this.mensajeExito = 'Datos exportados correctamente';
      this.loading = false;

      setTimeout(() => {
        this.mensajeExito = '';
      }, 3000);
    }, 1000);
  }

  private limpiarMensajes() {
    this.mensajeExito = '';
    this.mensajeError = '';
  }

  // Helper para formatear fecha
  formatearFecha(fecha?: Date): string {
    if (!fecha) return 'No especificada';
    return new Date(fecha).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  // Calcular edad
  calcularEdad(fechaNacimiento?: Date): string {
    if (!fechaNacimiento) return 'No especificada';

    const hoy = new Date();
    const nacimiento = new Date(fechaNacimiento);
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mes = hoy.getMonth() - nacimiento.getMonth();

    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
      edad--;
    }

    return `${edad} años`;
  }

  // Obtener tiempo desde registro
  getTiempoRegistro(): string {
    if (!this.perfil.estadisticas?.fechaRegistro) return '';

    const registro = new Date(this.perfil.estadisticas.fechaRegistro);
    const hoy = new Date();
    const diffTime = Math.abs(hoy.getTime() - registro.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 30) {
      return `${diffDays} días`;
    } else if (diffDays < 365) {
      const meses = Math.floor(diffDays / 30);
      return `${meses} ${meses === 1 ? 'mes' : 'meses'}`;
    } else {
      const años = Math.floor(diffDays / 365);
      return `${años} ${años === 1 ? 'año' : 'años'}`;
    }
  }
}
