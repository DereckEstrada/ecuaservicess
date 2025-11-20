import { Routes } from '@angular/router';
import { Login } from './login/login';
import { HomeComponent } from './pages/home/home';
import { authGuard } from './guards/auth-guard';
import { GestionAcceso } from './pages/gestion-acesso/gestion-acceso';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: Login },
  {
    path: 'home',
    component: HomeComponent,
    canActivate: [authGuard] // Proteger la ruta
  },
  { path: 'acceso', component: GestionAcceso, canActivate: [authGuard] },
  // Agrega aquí tus otros módulos
  { path: '**', redirectTo: '/login' }
];
