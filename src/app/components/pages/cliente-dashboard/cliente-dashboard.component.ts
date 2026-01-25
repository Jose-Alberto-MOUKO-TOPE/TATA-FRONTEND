import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-cliente-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cliente-dashboard.component.html',
  styleUrls: ['./cliente-dashboard.component.css']
})
export class ClienteDashboardComponent implements OnInit {
  usuario: any = null;
  pedidosRecientes: any[] = [];
  productosRecomendados: any[] = [];

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.cargarUsuario();
    this.cargarPedidosRecientes();
    this.cargarProductosRecomendados();
  }

  cargarUsuario(): void {
    this.usuario = this.authService.getUsuarioActual();
  }

  cargarPedidosRecientes(): void {
    this.pedidosRecientes = [
      { id: 1, fecha: '2024-01-15', total: 1200, estado: 'Entregado', producto: 'Laptop Gamer' },
      { id: 2, fecha: '2024-01-10', total: 80, estado: 'En camino', producto: 'Zapatos Deportivos' },
      { id: 3, fecha: '2024-01-05', total: 500, estado: 'Procesando', producto: 'Sofá Moderno' }
    ];
  }

  cargarProductosRecomendados(): void {
    this.productosRecomendados = [
      { id: 1, nombre: 'Auriculares Bluetooth', precio: 50, categoria: 'Electrónicos', imagen: 'https://via.placeholder.com/150' },
      { id: 2, nombre: 'Mochila Impermeable', precio: 35, categoria: 'Ropa', imagen: 'https://via.placeholder.com/150' },
      { id: 3, nombre: 'Lámpara LED', precio: 25, categoria: 'Hogar', imagen: 'https://via.placeholder.com/150' },
      { id: 4, nombre: 'Raqueta Tenis', precio: 40, categoria: 'Deportes', imagen: 'https://via.placeholder.com/150' }
    ];
  }
}
