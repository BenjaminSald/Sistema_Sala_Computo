import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-docente-sidebar',
  imports: [CommonModule],
  templateUrl: './docente-sidebar.html',
  styleUrl: './docente-sidebar.css'
})
export class DocenteSidebar {

  menuItems = [
    { icon: '⊞', label: 'Panel principal', ruta: '/docente/dashboard' },
    { icon: '📅', label: 'Disponibilidad',  ruta: '/docente/horarios' },
    { icon: '🔔', label: 'Notificaciones',  ruta: '/docente/notificaciones' },
    { icon: '❓', label: 'Ayuda',           ruta: '/docente/ayuda' },
    { icon: '⚙️', label: 'Configuración',   ruta: '/docente/configuracion' },
  ];

  constructor(private router: Router) {}

  navegar(ruta: string) {
    this.router.navigate([ruta]);
  }

  isActive(ruta: string): boolean {
    return this.router.url === ruta;
  }

  cerrarSesion() {
    this.router.navigate(['/']);
  }
}