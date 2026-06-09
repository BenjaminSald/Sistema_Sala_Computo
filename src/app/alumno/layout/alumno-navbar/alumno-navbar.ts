import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-alumno-navbar',
  imports: [CommonModule],
  templateUrl: './alumno-navbar.html',
  styleUrl: './alumno-navbar.css'
})
export class AlumnoNavbar {
  usuario = {
    nombre: 'Benjamín Pinson Pineda',
    iniciales: 'BP',
    notificaciones: 2
  };
}