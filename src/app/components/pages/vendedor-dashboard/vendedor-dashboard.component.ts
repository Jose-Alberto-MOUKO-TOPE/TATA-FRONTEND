// src/app/pages/vendedor-panel/vendedor-panel.component.ts - VERSIÓN CORREGIDA
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../services/auth.service';
import { ProductoService } from '../../../services/producto.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-vendedor-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './vendedor-dashboard.component.html',
  styleUrls: ['./vendedor-dashboard.component.css']
})
export class VendedorDashboardComponent implements OnInit {
  usuario: any = null;
  slotsInfo: any[] = [];
  categorias: string[] = ['Ropa', 'Electrónicos', 'Hogar', 'Deportes', 'Otros'];

  productoForm: FormGroup;
  archivoImagen: File | null = null;
  imagenPreview: string | null = null;

  subiendoImagen = false;
  creandoProducto = false;

  mensajeProducto = '';
  errorProducto = false;

  constructor(
    private authService: AuthService,
    private productoService: ProductoService,
    private fb: FormBuilder
  ) {
    this.productoForm = this.fb.group({
      nombre: ['', Validators.required],
      descripcion: ['', Validators.required],
      precio: [0, [Validators.required, Validators.min(0)]],
      cantidad: [1, [Validators.required, Validators.min(1)]],
      categoria: ['', Validators.required],
      imagenUrl: ['']
    });
  }

  ngOnInit(): void {
    this.usuario = this.authService.getUsuarioActual();
    this.cargarSlotsInfo();

    // Observar cambios en la categoría para mostrar slots disponibles
    this.productoForm.get('categoria')?.valueChanges.subscribe(categoria => {
      if (categoria) {
        this.verificarSlotsDisponibles(categoria);
      }
    });
  }

  cargarSlotsInfo(): void {
    if (!this.usuario) return;

    // Cargar información de slots para cada categoría
    this.categorias.forEach(categoria => {
      this.productoService.obtenerSlotsDisponibles(categoria, this.usuario.id).subscribe({
        next: (data: any) => {
          this.slotsInfo.push({
            categoria: categoria,
            slotsOcupados: data.slotsOcupados || 0,
            slotsDisponibles: data.slotsDisponibles || 0,
            slotsMaximos: data.configuracion?.slotsMaximos || 10
          });
        },
        error: (error) => {
          console.error('Error cargando slots:', error);
        }
      });
    });
  }

  getSlotsDisponibles(categoria: string): number {
    const slot = this.slotsInfo.find(s => s.categoria === categoria);
    return slot ? slot.slotsDisponibles : 0;
  }

  tieneSlotsDisponibles(): boolean {
    const categoria = this.productoForm.get('categoria')?.value;
    if (!categoria) return true; // Permitir continuar sin seleccionar

    const slotsDisponibles = this.getSlotsDisponibles(categoria);
    return slotsDisponibles > 0;
  }

  verificarSlotsDisponibles(categoria: string): void {
    const slotsDisponibles = this.getSlotsDisponibles(categoria);
    if (slotsDisponibles === 0) {
      this.mensajeProducto = `No tienes slots disponibles en la categoría ${categoria}.`;
      this.errorProducto = true;
    } else {
      this.mensajeProducto = '';
      this.errorProducto = false;
    }
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      // Validar tipo de archivo
      if (!file.type.match('image.*')) {
        this.mensajeProducto = 'Por favor, selecciona solo archivos de imagen.';
        this.errorProducto = true;
        return;
      }

      // Validar tamaño (10MB)
      if (file.size > 10 * 1024 * 1024) {
        this.mensajeProducto = 'La imagen es demasiado grande (máx. 10MB).';
        this.errorProducto = true;
        return;
      }

      this.archivoImagen = file;

      // Crear vista previa
      const reader = new FileReader();
      reader.onload = () => {
        this.imagenPreview = reader.result as string;
      };
      reader.readAsDataURL(file);

      // Limpiar URL de imagen si existe
      this.productoForm.patchValue({ imagenUrl: '' });
    }
  }

  removerImagen(): void {
    this.archivoImagen = null;
    this.imagenPreview = null;
  }

  subirImagen(): Promise<string> {
    return new Promise((resolve, reject) => {
      if (!this.archivoImagen) {
        resolve('');
        return;
      }

      this.subiendoImagen = true;

      const formData = new FormData();
      formData.append('file', this.archivoImagen);

      this.productoService.subirImagen(formData).subscribe({
        next: (response: any) => {
          this.subiendoImagen = false;
          resolve(response.url);
        },
        error: (error) => {
          this.subiendoImagen = false;
          reject(error);
        }
      });
    });
  }

  async crearProducto(): Promise<void> {
    if (!this.productoForm.valid || !this.usuario) return;

    // Verificar slots disponibles
    const categoria = this.productoForm.get('categoria')?.value;
    if (!this.tieneSlotsDisponibles()) {
      this.mensajeProducto = `No tienes slots disponibles en la categoría ${categoria}.`;
      this.errorProducto = true;
      return;
    }

    this.creandoProducto = true;
    this.mensajeProducto = '';
    this.errorProducto = false;

    try {
      // 1. Subir imagen si hay archivo
      let imagenUrl = this.productoForm.get('imagenUrl')?.value;

      if (this.archivoImagen) {
        imagenUrl = await this.subirImagen();

        // Crear producto CON imagen
        const productoData = {
          ...this.productoForm.value,
          vendedorId: this.usuario.id,
          imagenUrl: imagenUrl
        };

        this.productoService.crearProductoConImagen(productoData, this.archivoImagen).subscribe({
          next: (response) => {
            this.mensajeProducto = '¡Producto publicado exitosamente!';
            this.errorProducto = false;
            this.creandoProducto = false;
            this.limpiarFormulario();

            // Actualizar slots info
            this.actualizarSlotsInfo(categoria);
          },
          error: (error) => {
            this.mensajeProducto = 'Error al publicar el producto: ' + (error.error?.message || 'Error desconocido');
            this.errorProducto = true;
            this.creandoProducto = false;
            console.error('Error:', error);
          }
        });

      } else {
        // Crear producto SIN imagen subida (solo URL)
        const productoData = {
          ...this.productoForm.value,
          vendedorId: this.usuario.id,
          imagenUrl: this.productoForm.get('imagenUrl')?.value || ''
        };

        this.productoService.crearProducto(productoData).subscribe({
          next: (response) => {
            this.mensajeProducto = '¡Producto publicado exitosamente!';
            this.errorProducto = false;
            this.creandoProducto = false;
            this.limpiarFormulario();

            // Actualizar slots info
            this.actualizarSlotsInfo(categoria);
          },
          error: (error) => {
            this.mensajeProducto = 'Error al publicar el producto: ' + (error.error?.message || 'Error desconocido');
            this.errorProducto = true;
            this.creandoProducto = false;
            console.error('Error:', error);
          }
        });
      }

    } catch (error) {
      this.mensajeProducto = 'Error al subir la imagen';
      this.errorProducto = true;
      this.creandoProducto = false;
    }
  }

  actualizarSlotsInfo(categoria: string): void {
    // Actualizar slots disponibles para la categoría
    const slotIndex = this.slotsInfo.findIndex(s => s.categoria === categoria);
    if (slotIndex !== -1) {
      this.slotsInfo[slotIndex].slotsOcupados += 1;
      this.slotsInfo[slotIndex].slotsDisponibles -= 1;
    }
  }

  limpiarFormulario(): void {
    this.productoForm.reset({
      precio: 0,
      cantidad: 1
    });
    this.removerImagen();
  }
}
