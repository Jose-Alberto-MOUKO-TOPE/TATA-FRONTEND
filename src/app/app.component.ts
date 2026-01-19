import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './shared/footer/footer.component';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent, FooterComponent],
  template: `
    <app-header></app-header>
    <main>
      <router-outlet></router-outlet>
    </main>
    <app-footer></app-footer>
  `,
  styles: []
})
export class AppComponent {
  title = 'TATA E-Commerce';

  constructor() {
    // Forzar recarga de usuario al iniciar la app
    const savedUser = localStorage.getItem('tata_usuario');
    if (savedUser) {
      console.log('Usuario cargado al iniciar:', JSON.parse(savedUser));
    }
  }
}
