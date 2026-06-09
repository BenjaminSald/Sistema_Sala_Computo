import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Notificacion {
  tipo: 'aprobada' | 'rechazada' | 'pendiente' | 'cancelada';
  titulo: string;
  descripcion: string;
  tiempo: string;
}

@Component({
  selector: 'app-notificaciones',
  imports: [CommonModule],
  templateUrl: './notificaciones.html',
  styleUrl: './notificaciones.css'
})
export class Notificaciones {

  notificaciones: Notificacion[] = [
    {
      tipo: 'aprobada',
      titulo: 'Solicitud aprobada — Sala 1 hoy',
      descripcion: 'Sin comentarios',
      tiempo: 'Hace 20 min',
    },
    {
      tipo: 'rechazada',
      titulo: 'Solicitud rechazada — Sala 1 Lunes',
      descripcion: 'Conflicto de horario con Materia Prioritaria · Puedes solicitar otro horario disponible',
      tiempo: 'Hace 2 hrs',
    },
    {
      tipo: 'pendiente',
      titulo: 'Solicitud pendiente — Sala 2 Miércoles',
      descripcion: 'Tu solicitud está siendo revisada por el administrador',
      tiempo: 'Hace 3 hrs',
    },
    {
      tipo: 'cancelada',
      titulo: 'Solicitud cancelada — Sala 1 Viernes',
      descripcion: 'Cancelada por el administrador',
      tiempo: 'Ayer',
    },
  ];

  getIcono(tipo: string): string {
    const iconos: Record<string, string> = {
      aprobada:  '✓',
      rechazada: '✗',
      pendiente: '⏳',
      cancelada: '✗',
    };
    return iconos[tipo] || '•';
  }

  eliminarNotificacion(index: number) {
    this.notificaciones.splice(index, 1);
  }
}