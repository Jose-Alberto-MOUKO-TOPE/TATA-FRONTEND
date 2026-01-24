import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {
  // Propiedades que faltaban
  estadisticas: any = {
    totalUsuarios: 0,
    totalProductos: 0,
    totalVentas: 0,
    totalIngresos: 0
  };

  configSlots: any[] = [
    { categoria: 'Electrónica', slotsMaximos: 10, slotsUsados: 3 },
    { categoria: 'Ropa', slotsMaximos: 15, slotsUsados: 8 },
    { categoria: 'Hogar', slotsMaximos: 12, slotsUsados: 5 }
  ];

  nuevosValores: number[] = [];

  constructor() {}

  ngOnInit(): void {
    this.cargarEstadisticas();
    this.inicializarNuevosValores();
  }

  cargarEstadisticas(): void {
    // Simular datos
    this.estadisticas = {
      totalUsuarios: 125,
      totalProductos: 89,
      totalVentas: 45,
      totalIngresos: 12500
    };
  }

  inicializarNuevosValores(): void {
    this.nuevosValores = this.configSlots.map(config => config.slotsMaximos);
  }

  actualizarSlots(categoria: string, nuevoValor: number): void {
    console.log(`Actualizando slots para ${categoria}: ${nuevoValor}`);

    const config = this.configSlots.find(c => c.categoria === categoria);
    if (config) {
      if (nuevoValor < 1) {
        alert('El valor debe ser mayor a 0');
        return;
      }

      if (nuevoValor < config.slotsUsados) {
        alert(`No puedes reducir a ${nuevoValor} porque hay ${config.slotsUsados} slots usados`);
        return;
      }

      config.slotsMaximos = nuevoValor;
      alert(`Slots actualizados para ${categoria}: ${nuevoValor}`);
    }
  }

  getSlotsDisponibles(categoria: string): number {
    const config = this.configSlots.find(c => c.categoria === categoria);
    return config ? config.slotsMaximos - config.slotsUsados : 0;
  }
}
