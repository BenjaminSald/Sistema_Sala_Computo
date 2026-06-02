import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'admin',
    loadChildren: () =>
      import('./admin/services/admin-routing.module').then(m => m.ADMIN_ROUTES)
  },
  {
    path: '**',
    redirectTo: 'admin'
  }
];