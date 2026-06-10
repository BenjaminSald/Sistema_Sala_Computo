// admin/layout/admin-navbar/admin-navbar.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-admin-navbar',
  standalone: true,
  imports: [],
  templateUrl: './admin-navbar.component.html',
  styleUrls: ['./admin-navbar.component.css']
})
export class AdminNavbarComponent {
  @Input()  titulo = 'UNISTMO · Gestión de Salas — Administrador';
  @Input()  solicitudesPendientes = 0;
  @Output() irSolicitudes = new EventEmitter<void>();
}
