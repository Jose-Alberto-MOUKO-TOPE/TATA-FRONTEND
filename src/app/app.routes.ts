// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { HomeComponent } from './components/pages/home/home.component';
import { ProductosComponent } from './components/pages/productos/productos.component';
import { ProductoDetalleComponent } from './components/pages/producto-detalle/producto-detalle.component';
import { LoginComponent } from './components/pages/login/login.component';
import { RegistroComponent } from './components/pages/registro/registro.component';
import { PerfilComponent } from './components/pages/perfil/perfil.component';
import { CarritoComponent } from './components/pages/carrito/carrito.component';
import { VendedorDashboardComponent } from './components/pages/vendedor-dashboard/vendedor-dashboard.component';
import { AdminDashboardComponent} from './components/pages/admin-dashboard/admin-dashboard.component';
import { AuthGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';
import { vendedorGuard } from './guards/vendedor.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'productos', component: ProductosComponent },
  { path: 'producto/:id', component: ProductoDetalleComponent },
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegistroComponent },
  {
    path: 'carrito',
    component: CarritoComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'perfil',
    component: PerfilComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'vendedor',
    component: VendedorDashboardComponent,
    canActivate: [vendedorGuard]
  },
  {
    path: 'admin',
    component: AdminDashboardComponent,
    canActivate: [adminGuard]
  },
  { path: '**', redirectTo: '' }
];
