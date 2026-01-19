import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { CarritoService, ItemCarrito, ResumenCarrito } from '../../../services/carrito.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './carrito.component.html',
  styleUrls: ['./carrito.component.css']
})
export class CarritoComponent implements OnInit, OnDestroy {
  items: ItemCarrito[] = [];
  resumen: ResumenCarrito = {
    subtotal: 0,
    envio: 0,
    descuento: 0,
    total: 0,
    itemsCount: 0
  };

  estaAutenticado = false;
  loading = false;
  modoEntrega: 'envio' | 'recogida' = 'envio';
  direccion = '';
  metodoPago: 'tarjeta' | 'paypal' | 'transferencia' = 'tarjeta';

  cupon = '';
  cuponAplicado = false;
  cuponValido = false;
  mensajeCupon = '';

  private carritoSubscription: Subscription = new Subscription();

  constructor(
    private carritoService: CarritoService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.estaAutenticado = this.authService.isAuthenticated();

    // Suscribirse a cambios en el carrito
    this.carritoSubscription = this.carritoService.getCarrito().subscribe(
      (carrito) => {
        this.items = carrito;
        this.actualizarResumen();
      }
    );

    // Cargar datos iniciales
    this.items = this.carritoService.getCarritoActual();
    this.actualizarResumen();
  }

  ngOnDestroy() {
    this.carritoSubscription.unsubscribe();
  }

  actualizarResumen() {
    this.resumen = this.carritoService.getResumen();
  }

  incrementarCantidad(item: ItemCarrito) {
    this.carritoService.actualizarCantidad(item.id, item.cantidad + 1);
  }

  decrementarCantidad(item: ItemCarrito) {
    if (item.cantidad > 1) {
      this.carritoService.actualizarCantidad(item.id, item.cantidad - 1);
    } else {
      this.eliminarItem(item.id);
    }
  }

  actualizarCantidad(item: ItemCarrito, event: Event) {
    const input = event.target as HTMLInputElement;
    const cantidad = parseInt(input.value, 10);

    if (!isNaN(cantidad) && cantidad > 0) {
      this.carritoService.actualizarCantidad(item.id, cantidad);
    } else {
      input.value = item.cantidad.toString();
    }
  }

  eliminarItem(id: number) {
    if (confirm('¿Estás seguro de eliminar este producto del carrito?')) {
      this.carritoService.eliminarProducto(id);
    }
  }

  vaciarCarrito() {
    if (confirm('¿Estás seguro de vaciar todo el carrito?')) {
      this.carritoService.vaciarCarrito();
    }
  }

  aplicarCupon() {
    if (!this.cupon.trim()) {
      this.mensajeCupon = 'Por favor ingresa un código de cupón';
      this.cuponValido = false;
      return;
    }

    this.loading = true;
    setTimeout(() => {
      const cuponesValidos = ['TATA10', 'BIENVENIDO15', 'VERANO2024'];
      const cuponIngresado = this.cupon.trim().toUpperCase();

      if (cuponesValidos.includes(cuponIngresado)) {
        this.cuponValido = true;
        this.cuponAplicado = true;
        this.mensajeCupon = '¡Cupón aplicado correctamente!';

        this.resumen.descuento += this.resumen.subtotal * 0.10;
        this.resumen.total = this.resumen.subtotal + this.resumen.envio - this.resumen.descuento;
      } else {
        this.cuponValido = false;
        this.cuponAplicado = false;
        this.mensajeCupon = 'Cupón no válido o expirado';
      }

      this.loading = false;
    }, 800);
  }

  removerCupon() {
    this.cupon = '';
    this.cuponAplicado = false;
    this.cuponValido = false;
    this.mensajeCupon = '';
    this.actualizarResumen();
  }

  procederAlPago() {
    if (this.items.length === 0) {
      alert('Tu carrito está vacío');
      return;
    }

    if (!this.estaAutenticado) {
      alert('Debes iniciar sesión para proceder al pago');
      this.router.navigate(['/login'], {
        queryParams: { returnUrl: '/carrito' }
      });
      return;
    }

    if (this.modoEntrega === 'envio' && !this.direccion.trim()) {
      alert('Por favor ingresa una dirección de envío');
      return;
    }

    const productosNoDisponibles = this.items.filter(item => !item.disponible);
    if (productosNoDisponibles.length > 0) {
      const nombres = productosNoDisponibles.map(item => item.nombre).join(', ');
      alert(`Los siguientes productos ya no están disponibles: ${nombres}`);
      return;
    }

    this.loading = true;
    setTimeout(() => {
      alert('Redirigiendo al proceso de pago...');
      this.loading = false;
    }, 1000);
  }

  seguirComprando() {
    this.router.navigate(['/productos']);
  }

  getTotalItems(): number {
    return this.items.reduce((total, item) => total + item.cantidad, 0);
  }

  getAhorroTotal(): number {
    const descuentoBase = this.carritoService.getAhorro();
    const descuentoCupon = this.cuponAplicado ? this.resumen.subtotal * 0.10 : 0;
    return descuentoBase + descuentoCupon;
  }

  estaDeshabilitado(): boolean {
    return this.loading || this.items.some(item => !item.disponible);
  }
}
