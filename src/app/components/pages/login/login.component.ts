import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';
  isLoading = false;
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit() {
    if (!this.email || !this.password) {
      this.errorMessage = 'Por favor, completa todos los campos';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    // Usar el AuthService para login
    this.authService.login(this.email, this.password).subscribe({
      next: (response) => {
        this.isLoading = false;

        // Redirigir según el rol del usuario
        const user = this.authService.getCurrentUser();
        if (user) {
          switch(user.rol) {
            case 'VENDEDOR':
              this.router.navigate(['/vendedor/dashboard']);
              break;
            case 'ADMIN':
              this.router.navigate(['/admin/dashboard']);
              break;
            default:
              this.router.navigate(['/']);
          }
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = 'Error al iniciar sesión. Por favor intenta nuevamente.';
      }
    });
  }

  loginAsVendedor() {
    this.email = 'vendedor@demo.com';
    this.password = 'demo123';
    this.onSubmit();
  }

  loginAsAdmin() {
    this.email = 'admin@demo.com';
    this.password = 'admin123';
    this.onSubmit();
  }

  loginAsCliente() {
    this.email = 'cliente@demo.com';
    this.password = 'demo123';
    this.onSubmit();
  }
}
