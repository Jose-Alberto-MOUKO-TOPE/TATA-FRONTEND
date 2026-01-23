// src/app/components/pages/admin-dashboard/admin-dashboard.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth.service';
import { AdminService } from '../../../services/admin.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {
  usuario: any = null;
  estadisticas: any = {};
  configSlots: any[] = [];
  nuevosValores: number[] = [];

  constructor(
    private authService: AuthService,
    private adminService: AdminService
  ) {}

  ngOnInit(): void {
    this.usuario = this.authService.getUsuarioActual();
    this.cargarEstadisticas();
    this.cargarConfigSlots();
  }

  cargarEstadisticas(): void {
    this.adminService.obtenerEstadisticas().subscribe({
      next: (data: any) => {
        this.estadisticas = data;
      },
      error: (error: any) => {
        console.error('Error cargando estadísticas:', error);
      }
    });
  }

  cargarConfigSlots(): void {
    this.adminService.obtenerConfigSlots().subscribe({
      next: (data: any) => {
        this.configSlots = data;
        this.nuevosValores = data.map((config: any) => config.slotsMaximos);
      },
      error: (error: any) => {
        console.error('Error cargando configuración de slots:', error);
      }
    });
  }

  actualizarSlots(categoria: string, nuevoMaximo: number): void {
    if (!categoria || nuevoMaximo < 1) return;

    this.adminService.actualizarSlotsCategoria(categoria, nuevoMaximo).subscribe({
      next: (response: any) => {
        const index = this.configSlots.findIndex(c => c.categoria === categoria);
        if (index !== -1) {
          this.configSlots[index].slotsMaximos = nuevoMaximo;
          this.configSlots[index].slotsDisponibles =
            nuevoMaximo - this.configSlots[index].slotsOcupados;

          alert(`Slots máximos actualizados a ${nuevoMaximo} para ${categoria}`);
        }
      },
      error: (error: any) => {
        console.error('Error actualizando slots:', error);
        alert('Error al actualizar los slots');
      }
    });
  }
}
