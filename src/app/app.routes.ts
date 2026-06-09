import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./home/pages/landing/landing').then(m => m.Landing),
  },
  {
    path: 'docente',
    loadComponent: () =>
      import('./docente/layout/docente-layout/docente-layout').then(m => m.DocenteLayout),
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./docente/pages/dashboard/dashboard').then(m => m.Dashboard),
      },
      {
        path: 'horarios',
        loadComponent: () =>
          import('./docente/pages/horarios/horarios').then(m => m.Horarios),
      },
      {
        path: 'notificaciones',
        loadComponent: () =>
          import('./docente/pages/notificaciones/notificaciones').then(m => m.Notificaciones),
      },
      {
        path: 'ayuda',
        loadComponent: () =>
          import('./docente/pages/ayuda/ayuda').then(m => m.Ayuda),
      },
      {
        path: 'configuracion',
        loadComponent: () =>
          import('./docente/pages/configuracion/configuracion').then(m => m.Configuracion),
      },
    ],
  },
  {
    path: 'alumno',
    loadComponent: () =>
      import('./alumno/layout/alumno-layout/alumno-layout').then(m => m.AlumnoLayout),
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./alumno/pages/dashboard/dashboard').then(m => m.Dashboard),
      },
      {
        path: 'horarios',
        loadComponent: () =>
          import('./alumno/pages/horarios/horarios').then(m => m.Horarios),
      },
      {
        path: 'notificaciones',
        loadComponent: () =>
          import('./alumno/pages/notificaciones/notificaciones').then(m => m.Notificaciones),
      },
      {
        path: 'ayuda',
        loadComponent: () =>
          import('./alumno/pages/ayuda/ayuda').then(m => m.Ayuda),
      },
      {
        path: 'configuracion',
        loadComponent: () =>
          import('./alumno/pages/configuracion/configuracion').then(m => m.Configuracion),
      },
    ],
  },
];