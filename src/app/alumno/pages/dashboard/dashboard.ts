import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  usuario = {
    nombre: 'Benjamín Pinson Pineda',
    rol: 'Alumno · Ingeniería en Computación',
  };

  metricas = [
    { valor: 2, label: 'Salas Disponibles',         color: 'verde'   },
    { valor: 2, label: 'Mis solicitudes pendientes', color: 'naranja' },
    { valor: 1, label: 'Aprobadas',                  color: 'azul'    },
  ];

  solicitudes = [
    {
      sala: 'Sala B',
      horario: 'Mié 14:00–16:00',
      materia: 'Compiladores',
      tiempo: 'Hace 10 min',
      estado: 'pendiente',
    },
    {
      sala: 'Sala A',
      horario: 'Jue 08:00–10:00',
      materia: 'IA',
      tiempo: 'Aprobada hoy',
      estado: 'aprobada',
    },
  ];

  constructor(private router: Router) {}

  cancelarSolicitud(index: number) {
    this.solicitudes.splice(index, 1);
  }

  irAHorarios() {
    this.router.navigate(['/alumno/horarios']);
  }
}