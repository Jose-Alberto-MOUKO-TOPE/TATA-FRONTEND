// src/app/components/pages/home/home.component.ts - CORREGIDO
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService, Usuario } from '../../../services/auth.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy {
  usuarioActual: Usuario | null = null;
  private userSubscription: Subscription = new Subscription();
  productosDestacados = [
    { id: 1, nombre: 'iPhone 13 Pro', precio: 699, categoria: 'Electrónicos', imagen: 'https://via.placeholder.com/300x200/2563eb/ffffff?text=iPhone+13' },
    { id: 2, nombre: 'Zapatillas Running Nike', precio: 89, categoria: 'Deportes', imagen: 'https://via.placeholder.com/300x200/10b981/ffffff?text=Zapatillas' },
    { id: 3, nombre: 'Sofá Moderno 3 plazas', precio: 450, categoria: 'Hogar', imagen: 'https://via.placeholder.com/300x200/8b5cf6/ffffff?text=Sofá' }
  ];

  constructor(public authService: AuthService) {}

  ngOnInit() {
    this.userSubscription = this.authService.usuario$.subscribe(
      (user: Usuario | null) => {
        this.usuarioActual = user;
      }
    );
    this.usuarioActual = this.authService.getUsuarioActual();
  }

  ngOnDestroy() {
    if (this.userSubscription) {
      this.userSubscription.unsubscribe();
    }
  }
}
