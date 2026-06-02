// admin/layout/admin-sidebar/admin-sidebar.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-admin-sidebar',
  standalone: true,
  imports: [NgIf],
  templateUrl: './admin-sidebar.component.html',
  styleUrls: ['./admin-sidebar.component.css']
})
export class AdminSidebarComponent {
  @Input()  paginaActiva = 'dashboard';
  @Input()  solicitudesPendientes = 0;
  @Output() navegacion = new EventEmitter<string>();

  navegar(pagina: string): void {
    this.navegacion.emit(pagina);
  }
}
