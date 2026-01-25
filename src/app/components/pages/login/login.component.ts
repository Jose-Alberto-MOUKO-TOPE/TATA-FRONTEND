import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  error: string = '';
  loading: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    if (!this.email || !this.password) {
      this.error = 'Por favor, ingresa email y contraseña';
      return;
    }

    this.error = '';
    this.loading = true;

    // Usar el método loginOld que ya tienes en AuthService
    this.authService.loginOld(this.email, this.password).subscribe({
      next: (response: any) => {
        this.loading = false;

        if (response.success && response.usuario) {
          this.redirectByRole(response.usuario.rol, response.usuario.id);
        } else {
          this.error = 'Error en la autenticación';
        }
      },
      error: (err) => {
        this.loading = false;
        this.error = 'Credenciales incorrectas. Por favor, intenta nuevamente.';
        console.error('Error en login:', err);
      }
    });
  }

  private redirectByRole(rol: string, userId: number): void {
    switch(rol) {
      case 'CLIENTE':
        this.router.navigate(['/cliente-dashboard']);
        break;
      case 'VENDEDOR':
        this.router.navigate(['/vendedor-dashboard']);
        break;
      case 'ADMIN':
        this.router.navigate(['/admin-dashboard']);
        break;
      default:
        this.router.navigate(['/home']);
    }
  }

  // BOTONES DEMO FUNCIONALES
  loginAsCliente(): void {
    this.email = 'cliente@demo.com';
    this.password = 'password123';
    this.onSubmit();
  }

  loginAsVendedor(): void {
    this.email = 'vendedor@demo.com';
    this.password = 'password123';
    this.onSubmit();
  }

  loginAsAdmin(): void {
    this.email = 'admin@demo.com';
    this.password = 'password123';
    this.onSubmit();
  }

  // MÉTODO PARA IR A REGISTRO - AÑADIDO
  goToRegister(): void {
    this.router.navigate(['/registro']);
  }
}
