import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-vendedor-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './vendedor-dashboard.component.html',
  styleUrls: ['./vendedor-dashboard.component.css']
})
export class VendedorDashboardComponent implements OnInit {
  // Propiedades para slots
  slotsInfo: any[] = [
    { categoria: 'Electrónica', disponibles: 7, usados: 3 },
    { categoria: 'Ropa', disponibles: 7, usados: 8 },
    { categoria: 'Hogar', disponibles: 7, usados: 5 }
  ];

  // Formulario
  productoForm: FormGroup;

  // Categorías disponibles
  categorias: string[] = ['Electrónica', 'Ropa', 'Hogar'];

  // Estado de imagen
  imagenSeleccionada: File | null = null;
  imagenPreview: string | ArrayBuffer | null = null;
  subiendoImagen: boolean = false;

  // Estado del formulario
  creandoProducto: boolean = false;
  mensajeProducto: string = '';
  errorProducto: boolean = false;

  constructor(private fb: FormBuilder) {
    this.productoForm = this.fb.group({
      nombre: ['', Validators.required],
      descripcion: ['', Validators.required],
      precio: ['', [Validators.required, Validators.min(1)]],
      categoria: ['', Validators.required],
      stock: ['', [Validators.required, Validators.min(1)]],
      imagen: ['']
    });
  }

  ngOnInit(): void {
    this.cargarSlots();
  }

  cargarSlots(): void {
    // Simular datos de slots
    this.slotsInfo = [
      { categoria: 'Electrónica', disponibles: 7, usados: 3, total: 10 },
      { categoria: 'Ropa', disponibles: 7, usados: 8, total: 15 },
      { categoria: 'Hogar', disponibles: 7, usados: 5, total: 12 }
    ];
  }

  getSlotsDisponibles(categoria: string): number {
    const slot = this.slotsInfo.find(s => s.categoria === categoria);
    return slot ? slot.disponibles : 0;
  }

  tieneSlotsDisponibles(): boolean {
    const categoria = this.productoForm.get('categoria')?.value;
    if (!categoria) return false;
    return this.getSlotsDisponibles(categoria) > 0;
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.imagenSeleccionada = input.files[0];

      // Crear preview
      const reader = new FileReader();
      reader.onload = () => {
        this.imagenPreview = reader.result;
      };
      reader.readAsDataURL(this.imagenSeleccionada);

      this.productoForm.patchValue({ imagen: this.imagenSeleccionada });
    }
  }

  removerImagen(): void {
    this.imagenSeleccionada = null;
    this.imagenPreview = null;
    this.productoForm.patchValue({ imagen: null });
  }

  crearProducto(): void {
    if (!this.productoForm.valid) {
      this.mostrarMensaje('Por favor, completa todos los campos requeridos', true);
      return;
    }

    if (!this.tieneSlotsDisponibles()) {
      this.mostrarMensaje('No tienes slots disponibles para esta categoría', true);
      return;
    }

    this.creandoProducto = true;
    this.mensajeProducto = '';

    // Simular creación del producto
    setTimeout(() => {
      const formData = this.productoForm.value;
      console.log('Producto creado:', formData);

      this.mostrarMensaje('Producto creado exitosamente', false);
      this.limpiarFormulario();
      this.actualizarSlotsUsados(formData.categoria);
      this.creandoProducto = false;
    }, 2000);
  }

  actualizarSlotsUsados(categoria: string): void {
    const slot = this.slotsInfo.find(s => s.categoria === categoria);
    if (slot && slot.disponibles > 0) {
      slot.disponibles--;
      slot.usados++;
    }
  }

  mostrarMensaje(mensaje: string, esError: boolean): void {
    this.mensajeProducto = mensaje;
    this.errorProducto = esError;

    setTimeout(() => {
      this.mensajeProducto = '';
    }, 5000);
  }

  limpiarFormulario(): void {
    this.productoForm.reset();
    this.imagenSeleccionada = null;
    this.imagenPreview = null;
  }
}
