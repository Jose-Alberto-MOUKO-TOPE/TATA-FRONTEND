import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container py-5 text-center">
      <div class="display-1 text-muted mb-3">404</div>
      <h1 class="fw-bold mb-3">Página no encontrada</h1>
      <p class="lead mb-4">
        La página que estás buscando no existe o ha sido movida.
      </p>
      <a [routerLink]="['/']" class="btn btn-primary btn-lg">
        Volver al inicio
      </a>
    </div>
  `,
  styles: []
})
export class NotFoundComponent {}
