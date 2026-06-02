// admin/pages/dashboard/dashboard.component.ts
import { Component, OnInit } from '@angular/core';
import { NgFor } from '@angular/common';

interface Metrica { salas: number; disponibles: number; solicitudesNuevas: number; equipos: number; }
interface ActividadItem { titulo: string; detalle: string; tiempo: string; color: string; }

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [NgFor],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  metricas: Metrica = { salas: 2, disponibles: 2, solicitudesNuevas: 5, equipos: 56 };
  solicitudesPendientes = 5;

  actividad: ActividadItem[] = [
    { titulo: 'Nueva solicitud',    detalle: 'Sala 1  Mié 14:00–15:00 · Máquina 03', tiempo: 'Hace 5 min',  color: '#E8A020' },
    { titulo: 'Solicitud aprobada', detalle: 'Sala 2  Jue 9:00–10:30 · Sala completa', tiempo: 'Hace 20 min', color: '#22c55e' },
    { titulo: 'Solicitud rechazada',detalle: 'Sala 2  Jue 9:00–10:00 · Máquina 17',  tiempo: 'Hoy 08:32',   color: '#ef4444' },
  ];

  ngOnInit(): void {}
}
