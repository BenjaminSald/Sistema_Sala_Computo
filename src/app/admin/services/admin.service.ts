import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  pendingCount = 5;

  stats = [
    {
      label: 'Salas registradas',
      value: 2,
      color: 'blue'
    },
    {
      label: 'Disponibles ahora',
      value: 2,
      color: 'green'
    },
    {
      label: 'Solicitudes nuevas',
      value: 5,
      color: 'orange'
    },
    {
      label: 'Equipos totales',
      value: 56,
      color: 'red'
    }
  ];

  recentActivity = [
    {
      desc: 'Nueva solicitud',
      sala: 'Sala 1',
      horario: 'Mié 14:00–15:00',
      detalle: 'Máquina 03',
      tiempo: 'Hace 5 min',
      type: 'blue'
    },
    {
      desc: 'Solicitud aprobada',
      sala: 'Sala 2',
      horario: 'Jue 09:00–10:30',
      detalle: 'Sala completa',
      tiempo: 'Hace 20 min',
      type: 'green'
    },
    {
      desc: 'Solicitud rechazada',
      sala: 'Sala 2',
      horario: 'Jue 09:00–10:00',
      detalle: 'Máquina 17',
      tiempo: 'Hoy 08:32',
      type: 'red'
    }
  ];

}