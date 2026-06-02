// admin/services/admin-routing.module.ts
import { Routes } from '@angular/router';
import { AdminLayoutComponent }   from '../layout/admin-layout/admin-layout.component';
import { DashboardComponent }     from '../pages/dashboard/dashboard.component';
import { HorariosComponent }      from '../pages/horarios/horarios.component';
import { SolicitudesComponent }   from '../pages/solicitudes/solicitudes.component';
import { ReportesComponent }      from '../pages/reportes/reportes.component';
import { ConfiguracionComponent } from '../pages/configuracion/configuracion.component';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    component: AdminLayoutComponent,
    children: [
      { path: '',              redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard',     component: DashboardComponent },
      { path: 'horarios',      component: HorariosComponent },
      { path: 'solicitudes',   component: SolicitudesComponent },
      { path: 'reportes',      component: ReportesComponent },
      { path: 'configuracion', component: ConfiguracionComponent },
    ]
  }
];
