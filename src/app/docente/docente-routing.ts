// src/app/docente/docente-routing.ts
import { Routes } from '@angular/router';
import { DocenteLayout } from './layout/docente-layout/docente-layout';

export const DOCENTE_ROUTES: Routes = [
  {
    path: '',
    component: DocenteLayout,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./pages/dashboard/dashboard').then(m => m.Dashboard)
      },
      {
        path: 'horarios',
        loadComponent: () =>
          import('./pages/horarios/horarios').then(m => m.Horarios)
      },
      {
        path: 'notificaciones',
        loadComponent: () =>
          import('./pages/notificaciones/notificaciones').then(m => m.Notificaciones)
      },
      {
        path: 'configuracion',
        loadComponent: () =>
          import('./pages/configuracion/configuracion').then(m => m.Configuracion)
      },
      {
        path: 'ayuda',
        loadComponent: () =>
          import('./pages/ayuda/ayuda').then(m => m.Ayuda)
      }
    ]
  }
];
