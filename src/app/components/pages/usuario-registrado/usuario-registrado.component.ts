// src/app/pages/user/user-dashboard/user-dashboard.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NotificationService } from '../../../services/notificacion.service';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './usuario-registrado.component.html',
  styleUrl: './usuario-registrado.component.css'
})
export class UserDashboardComponent implements OnInit {
  userInfo: any = {
    name: 'Usuario',
    email: 'usuario@ejemplo.com',
    memberSince: '2024-01-01'
  };

  notifications: any[] = [
    {
      id: 1,
      title: 'Producto Rechazado',
      message: 'Tu producto "Camiseta Premium" ha sido rechazado por el administrador',
      type: 'rejected',
      date: '2024-01-15 14:30',
      read: false
    },
    {
      id: 2,
      title: 'Pedido Enviado',
      message: 'Tu pedido #ORD-12345 ha sido enviado',
      type: 'shipped',
      date: '2024-01-14 10:15',
      read: true
    }
  ];

  recentOrders: any[] = [
    { id: 'ORD-12345', date: '2024-01-14', total: 49.99, status: 'Enviado' },
    { id: 'ORD-12344', date: '2024-01-12', total: 29.99, status: 'Entregado' },
    { id: 'ORD-12343', date: '2024-01-10', total: 89.99, status: 'Procesando' }
  ];



  loadUserData(): void {
    // Implementar carga de datos reales
    const userData = localStorage.getItem('user');
    if (userData) {
      this.userInfo = JSON.parse(userData);
    }
  }


  constructor(private notificationService: NotificationService) {}

  ngOnInit(): void {
    this.loadUserData();
    this.loadNotifications();
  }

  loadNotifications(): void {
    this.notificationService.notifications$.subscribe(notifications => {
      this.notifications = notifications;
    });
  }

  markAsRead(notificationId: number): void {
    this.notificationService.markAsRead(notificationId);
  }

  getUnreadCount(): number {
    return this.notificationService.getUnreadCount();
  }

}
