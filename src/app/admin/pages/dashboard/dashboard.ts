import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="admin-dashboard">
      <div class="admin-header">
        <h1>Panel de Administrador</h1>
        <button class="btn-outline" (click)="cerrarSesion()">Cerrar sesión</button>
      </div>
      <p>Bienvenido, puedes gestionar salas, usuarios y solicitudes desde el backend.</p>
      <div class="admin-notice">
        <p>Las acciones administrativas aún se pueden completar desde los endpoints protegidos del sistema.</p>
      </div>
    </section>
  `,
  styles: [
    `
      .admin-dashboard { padding: 2rem; }
      .admin-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
      .admin-notice { margin-top: 1.5rem; padding: 1rem; border-radius: 8px; background: #eef3ff; color: #1f2937; }
      .btn-outline { border: 1px solid #3b82f6; color: #3b82f6; background: transparent; padding: 0.75rem 1rem; border-radius: 0.75rem; cursor: pointer; }
    `
  ]
})
export class AdminDashboard {
  constructor(private auth: AuthService, private router: Router) {}

  cerrarSesion() {
    this.auth.logout().subscribe({
      next: () => this.router.navigate(['/']),
      error: () => this.router.navigate(['/']),
    });
  }
}
