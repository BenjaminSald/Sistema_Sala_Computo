// admin/services/admin-data.service.ts
// Servicio que consume la API de JSON Server (localhost:3000)

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// ── Interfaces ──────────────────────────────────────────────────────────────

export interface Sala {
  id: string;
  nombre: string;
  edificio: string;
  equipos: number;
  capacidad: number;
  activa: boolean;
}

export interface Equipo {
  id: string;
  nombre: string;
  so: string;
  tipo: string;
  salaId: string;
  estado: 'activo' | 'dañado';
}

export interface BloqueHorario {
  id?: string;
  salaId: string;
  dia: number;
  hora: string;
  horaFin: string;
  materia: string;
  docente: string;
  grupo: string;
  tipo: 'sala-completa' | 'individual';
  maquina?: string;
}

export interface Solicitud {
  id?: string;
  iniciales: string;
  rolNombre: string;
  rolSolicitante: 'Docente' | 'Alumno';
  salaId: string;
  horario: string;
  materia: string;
  grupo: string;
  hace: string;
  estado: 'pendiente' | 'aprobada' | 'rechazada' | 'cancelada';
  horarioPreAsignado?: boolean;
  conflicto?: string | null;
  prioritaria?: boolean;
}

// ── Servicio ─────────────────────────────────────────────────────────────────

@Injectable({ providedIn: 'root' })
export class AdminDataService {

  private api = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  // ── SALAS ──
  getSalas(): Observable<Sala[]> {
    return this.http.get<Sala[]>(`${this.api}/salas`);
  }
  addSala(sala: Omit<Sala, 'id'>): Observable<Sala> {
    return this.http.post<Sala>(`${this.api}/salas`, sala);
  }
  updateSala(sala: Sala): Observable<Sala> {
    return this.http.put<Sala>(`${this.api}/salas/${sala.id}`, sala);
  }

  // ── EQUIPOS ──
  getEquipos(): Observable<Equipo[]> {
    return this.http.get<Equipo[]>(`${this.api}/equipos`);
  }
  addEquipo(equipo: Omit<Equipo, 'id'>): Observable<Equipo> {
    return this.http.post<Equipo>(`${this.api}/equipos`, equipo);
  }
  updateEquipo(equipo: Equipo): Observable<Equipo> {
    return this.http.put<Equipo>(`${this.api}/equipos/${equipo.id}`, equipo);
  }

  // ── HORARIOS ──
  getHorarios(): Observable<BloqueHorario[]> {
    return this.http.get<BloqueHorario[]>(`${this.api}/horarios`);
  }
  addHorario(horario: Omit<BloqueHorario, 'id'>): Observable<BloqueHorario> {
    return this.http.post<BloqueHorario>(`${this.api}/horarios`, horario);
  }
  deleteHorario(id: string): Observable<void> {
    return this.http.delete<void>(`${this.api}/horarios/${id}`);
  }

  // ── SOLICITUDES ──
  getSolicitudes(): Observable<Solicitud[]> {
    return this.http.get<Solicitud[]>(`${this.api}/solicitudes`);
  }
  updateSolicitud(solicitud: Solicitud): Observable<Solicitud> {
    return this.http.put<Solicitud>(`${this.api}/solicitudes/${solicitud.id}`, solicitud);
  }
  addSolicitud(solicitud: Omit<Solicitud, 'id'>): Observable<Solicitud> {
    return this.http.post<Solicitud>(`${this.api}/solicitudes`, solicitud);
  }
}
