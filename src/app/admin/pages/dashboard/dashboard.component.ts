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
  metricas: Metrica = { salas: 2, disponibles: 2, solicitudesNuevas: 0, equipos: 0 };
  solicitudesPendientes = 0;

  actividad: ActividadItem[] = [];

  ngOnInit(): void {}
}