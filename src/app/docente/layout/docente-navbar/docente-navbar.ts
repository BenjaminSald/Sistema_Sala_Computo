import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-docente-navbar',
  imports: [CommonModule],
  templateUrl: './docente-navbar.html',
  styleUrl: './docente-navbar.css'
})
export class DocenteNavbar {
  @Input() titulo: string = '';

  usuario = {
    nombre: 'Benjamín Pinzón Tapia',
    iniciales: 'BP',
    notificaciones: 3
  };
}