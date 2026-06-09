import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-alumno-sidebar',
  imports: [CommonModule],
  templateUrl: './alumno-sidebar.html',
  styleUrl: './alumno-sidebar.css'
})
export class AlumnoSidebar {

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