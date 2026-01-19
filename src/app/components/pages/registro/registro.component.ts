import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface Usuario {
  nombre: string;
  email: string;
  password: string;
  rol: 'CLIENTE' | 'VENDEDOR' | 'ADMIN';
}

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.css']
})
export class RegistroComponent {
  usuario: Usuario = {
    nombre: '',
    email: '',
    password: '',
    rol: 'CLIENTE'
  };

  confirmPassword = '';
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(private router: Router) {}

  onSubmit() {
    // Validaciones
    if (!this.usuario.nombre || !this.usuario.email || !this.usuario.password) {
      this.errorMessage = 'Todos los campos son obligatorios';
      return;
    }

    if (this.usuario.password !== this.confirmPassword) {
      this.errorMessage = 'Las contraseñas no coinciden';
      return;
    }

    if (this.usuario.password.length < 6) {
      this.errorMessage = 'La contraseña debe tener al menos 6 caracteres';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    // Simulación de registro
    setTimeout(() => {
      this.successMessage = '¡Cuenta creada exitosamente!';

      // Auto login después de registro
      const usuarioGuardar = {
        ...this.usuario,
        activo: true
      };

      localStorage.setItem('tata_usuario', JSON.stringify(usuarioGuardar));

      setTimeout(() => {
        this.router.navigate(['/']);
      }, 1500);

      this.isLoading = false;
    }, 1000);
  }

  selectRole(role: 'CLIENTE' | 'VENDEDOR') {
    this.usuario.rol = role;
  }
}
