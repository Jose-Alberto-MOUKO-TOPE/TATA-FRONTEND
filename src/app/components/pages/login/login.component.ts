// src/app/components/pages/login/login.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  loading: boolean = false;
  error: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit() {
    if (!this.email || !this.password) {
      this.error = 'Por favor, completa todos los campos';
      return;
    }

    this.loading = true;
    this.error = '';

    this.authService.loginOld(this.email, this.password).subscribe({
      next: () => {
        this.loading = false;
        const user = this.authService.getUsuarioActual();
        if (user) {
          if (user.rol === 'ADMIN') {
            this.router.navigate(['/admin']);
          } else if (user.rol === 'VENDEDOR') {
            this.router.navigate(['/vendedor']);
          } else {
            this.router.navigate(['/']);
          }
        }
      },
      error: () => {
        this.loading = false;
        this.error = 'Credenciales incorrectas. Usa: cliente@demo.com, vendedor@demo.com o admin@demo.com';
      }
    });
  }

  loginAsVendedor(): void {
    this.email = 'vendedor@demo.com';
    this.password = 'demo123';
    this.onSubmit();
  }

  loginAsAdmin(): void {
    this.email = 'admin@demo.com';
    this.password = 'demo123';
    this.onSubmit();
  }
}

//NuevoPassword02
