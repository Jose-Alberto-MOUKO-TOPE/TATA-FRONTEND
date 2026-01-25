import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';
import { RoleGuard } from './guards/rol.guard';
export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  {
    path: 'home',
    loadComponent: () => import('./components/pages/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./components/pages/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'registro',
    loadComponent: () => import('./components/pages/registro/registro.component').then(m => m.RegistroComponent)
  },

  // Rutas de perfil según rol
  {
    path: 'perfil-cliente/:id',
    loadComponent: () => import('./components/pages/cliente-dashboard/cliente-dashboard.component').then(m => m.ClienteDashboardComponent),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['CLIENTE'] }
  },
  {
    path: 'perfil-vendedor/:id',
    loadComponent: () => import('./components/pages/vendedor-dashboard/vendedor-dashboard.component').then(m => m.VendedorDashboardComponent),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['VENDEDOR'] }
  },
  {
    path: 'perfil-admin/:id',
    loadComponent: () => import('./components/pages/admin-dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ADMIN'] }
  },



  // Otras rutas protegidas
  {
    path: 'carrito',
    loadComponent: () => import('./components/pages/carrito/carrito.component').then(m => m.CarritoComponent),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['CLIENTE'] }
  },

  // Rutas públicas adicionales (ajusta según tu proyecto)
  {
    path: 'productos',
    loadComponent: () => import('./components/pages/productos/productos.component').then(m => m.ProductosComponent)
  },
  {
  path: 'producto-detalle/:id',
  loadComponent: () => import('./components/pages/producto-detalle/producto-detalle.component').then(m => m.ProductoDetalleComponent)
},


  { path: '**', redirectTo: '/home' }
];
