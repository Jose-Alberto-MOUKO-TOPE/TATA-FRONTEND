// src/app/services/notification.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Notification {
  id: number;
  title: string;
  message: string;
  type: 'rejected' | 'approved' | 'shipped' | 'message';
  date: string;
  read: boolean;
  productId?: number;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private notificationsSubject = new BehaviorSubject<Notification[]>([]);
  public notifications$ = this.notificationsSubject.asObservable();

  constructor() {
    // Cargar notificaciones del localStorage al iniciar
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    const stored = localStorage.getItem('user_notifications');
    if (stored) {
      this.notificationsSubject.next(JSON.parse(stored));
    }
  }

  private saveToStorage(): void {
    localStorage.setItem('user_notifications',
      JSON.stringify(this.notificationsSubject.value));
  }

  // Método para que el admin llame cuando rechaza un producto
  sendProductRejectedNotification(sellerId: number, productName: string, productId: number): void {
    const notification: Notification = {
      id: Date.now(),
      title: 'Producto Rechazado',
      message: `Tu producto "${productName}" ha sido rechazado por el administrador. Por favor, revisa los detalles y realiza las modificaciones necesarias.`,
      type: 'rejected',
      date: new Date().toISOString(),
      read: false,
      productId: productId
    };

    const currentNotifications = this.notificationsSubject.value;
    this.notificationsSubject.next([notification, ...currentNotifications]);
    this.saveToStorage();
  }

  markAsRead(notificationId: number): void {
    const current = this.notificationsSubject.value;
    const updated = current.map(notif =>
      notif.id === notificationId ? { ...notif, read: true } : notif
    );
    this.notificationsSubject.next(updated);
    this.saveToStorage();
  }

  getUnreadCount(): number {
    return this.notificationsSubject.value.filter(n => !n.read).length;
  }

  clearAll(): void {
    this.notificationsSubject.next([]);
    localStorage.removeItem('user_notifications');
  }
}
