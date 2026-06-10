// admin/layout/admin-layout/admin-layout.component.ts
import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs/operators';
import { AdminSidebarComponent } from '../admin-sidebar/admin-sidebar.component';
import { AdminNavbarComponent }  from '../admin-navbar/admin-navbar.component';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, AdminSidebarComponent, AdminNavbarComponent],
  templateUrl: './admin-layout.component.html',
  styleUrls: ['./admin-layout.component.css']
})
export class AdminLayoutComponent implements OnInit {
  paginaActiva = 'dashboard';
  solicitudesPendientes = 0;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe((e: any) => {
        const segments = e.urlAfterRedirects.split('/');
        this.paginaActiva = segments[segments.length - 1] || 'dashboard';
      });
    // Setear página activa inicial
    const segments = this.router.url.split('/');
    this.paginaActiva = segments[segments.length - 1] || 'dashboard';
  }

  onNavegar(pagina: string): void {
    this.paginaActiva = pagina;
    this.router.navigate(['/admin', pagina]);
  }
}
