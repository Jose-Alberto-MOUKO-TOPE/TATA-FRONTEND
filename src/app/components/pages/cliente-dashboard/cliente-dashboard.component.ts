import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-cliente-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cliente-dashboard.component.html',
  styleUrls: ['./cliente-dashboard.component.css']
})
export class ClienteDashboardComponent implements OnInit {
  clienteId: number | null = null;
  perfilData: any = null;

  constructor(
    private route: ActivatedRoute,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.clienteId = params['id'] ? +params['id'] : null;
      this.cargarPerfil();
    });
  }

  cargarPerfil(): void {
    // Aquí puedes cargar los datos del cliente desde tu API
    // Por ahora, mostramos datos básicos
    if (this.clienteId) {
      this.perfilData = {
        id: this.clienteId,
        nombre: 'Cliente ' + this.clienteId,
        email: 'cliente' + this.clienteId + '@example.com',
        rol: 'CLIENTE',
        fechaRegistro: new Date().toLocaleDateString()
      };
    }
  }
}
