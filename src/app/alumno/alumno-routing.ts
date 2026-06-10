// src/app/alumno/alumno-routing.ts
import { Routes } from '@angular/router';
import { AlumnoLayout } from './layout/alumno-layout/alumno-layout';

export const ALUMNO_ROUTES: Routes = [
  {
    path: '',
    component: AlumnoLayout,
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
