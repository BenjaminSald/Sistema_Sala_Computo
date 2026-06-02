// admin/admin.module.ts
// Punto de entrada lazy-load para el módulo admin.
// En proyectos Angular standalone se exporta directamente ADMIN_ROUTES.
// En app.routes.ts usa:
//   loadChildren: () => import('./admin/services/admin-routing.module').then(m => m.ADMIN_ROUTES)

export { ADMIN_ROUTES } from './services/admin-routing.module';
