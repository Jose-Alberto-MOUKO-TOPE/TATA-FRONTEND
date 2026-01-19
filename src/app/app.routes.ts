import { Routes } from '@angular/router';
import { VendedorGuard } from './guards/vendedor.guard';
import { AuthGuard } from './guards/auth.guard';
import { AdminGuard } from './guards/admin.guard';
import { UserDashboardComponent } from './components/pages/usuario-registrado/usuario-registrado.component';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('././components/pages/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('././components/pages/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'registro',
    loadComponent: () => import('././components/pages/registro/registro.component').then(m => m.RegistroComponent)
  },
  {
    path: 'productos',
    loadComponent: () => import('././components/pages/productos/productos.component').then(m => m.ProductosComponent)
  },
  {
    path: 'producto/:id',
    loadComponent: () => import('././components/pages/producto-detalle/producto-detalle.component').then(m => m.ProductoDetalleComponent)
  },
  {
    path: 'carrito',
    loadComponent: () => import('././components/pages/carrito/carrito.component').then(m => m.CarritoComponent)
  },
  {
    path: 'perfil',
    loadComponent: () => import('././components/pages/perfil/perfil.component').then(m => m.PerfilComponent)
  },
 {
    path: 'vendedor/dashboard',
    loadComponent: () => import('././components/pages/vendedor-dashboard/vendedor-dashboard.component').then(m => m.VendedorDashboardComponent),
    canActivate: [VendedorGuard]
  },
  {
    path: 'admin/dashboard',
    loadComponent: () => import('././components/pages/admin-dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent),
    canActivate: [AdminGuard]
  },
  {
    path: 'user',
    children: [
      {
        path: 'dashboard',
        component: UserDashboardComponent
      },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '**',
    loadComponent: () => import('././components/pages/not-found/not-found.component').then(m => m.NotFoundComponent)
  }
];
