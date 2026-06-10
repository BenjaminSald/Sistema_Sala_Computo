// src/app/app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  // ── Ruta raíz → Landing/Login ──────────────────────────────────────────────
  {
    path: '',
    loadComponent: () =>
      import('./home/pages/landing/landing').then(m => m.Landing)
  },

  // ── Admin ───────────────────────────────────────────────────────────────────
  {
    path: 'admin',
    loadChildren: () =>
      import('./admin/services/admin-routing.module').then(m => m.ADMIN_ROUTES)
  },

  // ── Docente ─────────────────────────────────────────────────────────────────
  {
    path: 'docente',
    loadChildren: () =>
      import('./docente/docente-routing').then(m => m.DOCENTE_ROUTES)
  },

  // ── Alumno ──────────────────────────────────────────────────────────────────
  {
    path: 'alumno',
    loadChildren: () =>
      import('./alumno/alumno-routing').then(m => m.ALUMNO_ROUTES)
  },

  // ── Cualquier otra ruta → login ─────────────────────────────────────────────
  {
    path: '**',
    redirectTo: ''
  }
];
