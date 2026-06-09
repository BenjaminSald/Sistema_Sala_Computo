// admin/pages/solicitudes/solicitudes.component.ts
import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Solicitud {
  id: string; iniciales: string; rolNombre: string; horario: string;
  materia: string; grupo: string; hace: string;
  estado: 'pendiente' | 'aprobada' | 'rechazada' | 'cancelada';
  horarioPreAsignado?: boolean; conflicto?: string; prioritaria?: boolean;
}

@Component({
  selector: 'app-solicitudes',
  standalone: true,
  imports: [NgFor, NgIf, FormsModule],
  templateUrl: './solicitudes.component.html',
  styleUrls: ['./solicitudes.component.css']
})
export class SolicitudesComponent implements OnInit {
  filtroEstado = 'todas';
  filtroOrden  = 'reciente';

  solicitudes: Solicitud[] = [];

  modalRechazoAbierto = false;
  comentarioRechazo   = '';
  private rechazoTargetId: string | null = null;

  ngOnInit(): void {}

  get solicitudesFiltradas(): Solicitud[] {
    let lista = this.solicitudes.filter(s => s.estado !== 'cancelada');
    if (this.filtroEstado !== 'todas') lista = lista.filter(s => s.estado === this.filtroEstado);
    return lista;
  }

  get pendientes()  { return this.solicitudes.filter(s => s.estado === 'pendiente').length; }
  get aprobadas()   { return this.solicitudes.filter(s => s.estado === 'aprobada').length ; }
  get rechazadas()  { return this.solicitudes.filter(s => s.estado === 'rechazada').length ; }

  avatarColor(estado: string): string {
    const map: Record<string,string> = { aprobada:'#16a34a', rechazada:'#dc2626', pendiente:'#6b7280', cancelada:'#9ca3af' };
    return map[estado] ?? '#6b7280';
  }

  aprobar(id: string): void {
    const s = this.solicitudes.find(x => x.id === id);
    if (s) s.estado = 'aprobada';
  }
  cancelar(id: string): void {
    if (!confirm('¿Cancelar esta solicitud?')) return;
    const s = this.solicitudes.find(x => x.id === id);
    if (s) s.estado = 'cancelada';
  }
  abrirRechazo(id: string): void {
    this.rechazoTargetId = id; this.comentarioRechazo = ''; this.modalRechazoAbierto = true;
  }
  cerrarRechazo(): void { this.modalRechazoAbierto = false; this.rechazoTargetId = null; }
  confirmarRechazo(): void {
    const s = this.solicitudes.find(x => x.id === this.rechazoTargetId);
    if (s) s.estado = 'rechazada';
    this.cerrarRechazo();
  }
}
