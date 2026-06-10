// admin/pages/solicitudes/solicitudes.component.ts
import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminDataService, Solicitud } from '../../services/admin-data.service';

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
  cargando = false;
  errorMsg = '';

  modalRechazoAbierto = false;
  comentarioRechazo   = '';
  errorComentario     = '';   // ← validación del modal de rechazo
  private rechazoTargetId: string | null = null;

  constructor(private adminData: AdminDataService) {}

  ngOnInit(): void {
    this.cargarSolicitudes();
  }

  cargarSolicitudes(): void {
    this.cargando = true;
    this.errorMsg = '';
    this.adminData.getSolicitudes().subscribe({
      next: (data) => {
        this.solicitudes = data;
        this.cargando = false;
      },
      error: () => {
        this.errorMsg = 'No se pudo conectar con el servidor. Verifica que JSON Server esté corriendo.';
        this.cargando = false;
      }
    });
  }

  get solicitudesFiltradas(): Solicitud[] {
    let lista = this.solicitudes.filter(s => s.estado !== 'cancelada');
    if (this.filtroEstado !== 'todas') {
      lista = lista.filter(s => s.estado === this.filtroEstado);
    }
    return lista;
  }

  get pendientes()  { return this.solicitudes.filter(s => s.estado === 'pendiente').length; }
  get aprobadas()   { return this.solicitudes.filter(s => s.estado === 'aprobada').length;  }
  get rechazadas()  { return this.solicitudes.filter(s => s.estado === 'rechazada').length; }

  avatarColor(estado: string): string {
    const map: Record<string, string> = {
      aprobada:  '#16a34a',
      rechazada: '#dc2626',
      pendiente: '#6b7280',
      cancelada: '#9ca3af'
    };
    return map[estado] ?? '#6b7280';
  }

  // ── Aprobar ─────────────────────────────────────────────────────────────────
  aprobar(id: string): void {
    const s = this.solicitudes.find(x => x.id === id);
    if (!s) return;
    const actualizada = { ...s, estado: 'aprobada' as const };
    this.adminData.updateSolicitud(actualizada).subscribe({
      next: () => { s.estado = 'aprobada'; },
      error: () => { alert('Error al aprobar. Verifica que JSON Server esté corriendo.'); }
    });
  }

  // ── Cancelar ────────────────────────────────────────────────────────────────
  cancelar(id: string): void {
    if (!confirm('¿Cancelar esta solicitud?')) return;
    const s = this.solicitudes.find(x => x.id === id);
    if (!s) return;
    const actualizada = { ...s, estado: 'cancelada' as const };
    this.adminData.updateSolicitud(actualizada).subscribe({
      next: () => { s.estado = 'cancelada'; },
      error: () => { alert('Error al cancelar. Verifica que JSON Server esté corriendo.'); }
    });
  }

  // ── Rechazar ────────────────────────────────────────────────────────────────
  abrirRechazo(id: string): void {
    this.rechazoTargetId = id;
    this.comentarioRechazo = '';
    this.errorComentario = '';
    this.modalRechazoAbierto = true;
  }
  cerrarRechazo(): void {
    this.modalRechazoAbierto = false;
    this.rechazoTargetId = null;
  }
  confirmarRechazo(): void {
    // Validación: el comentario es obligatorio al rechazar
    if (!this.comentarioRechazo.trim()) {
      this.errorComentario = 'Debes escribir un motivo de rechazo.';
      return;
    }
    const s = this.solicitudes.find(x => x.id === this.rechazoTargetId);
    if (!s) return;
    const actualizada = { ...s, estado: 'rechazada' as const };
    this.adminData.updateSolicitud(actualizada).subscribe({
      next: () => {
        s.estado = 'rechazada';
        this.cerrarRechazo();
      },
      error: () => { alert('Error al rechazar. Verifica que JSON Server esté corriendo.'); }
    });
  }
}
