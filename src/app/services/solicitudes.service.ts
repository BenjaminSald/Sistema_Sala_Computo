import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface Solicitud {
  id: string;
  usuario_id: string;
  sala_id: string;
  horario_id: string;
  motivo: string;
  estado: 'pendiente' | 'aprobada' | 'rechazada';
  fecha_creacion: string;
}

@Injectable({
  providedIn: 'root'
})
export class SolicitudesService {
  constructor(
    private http: HttpClient,
    private api: ApiService
  ) { }

  obtenerSolicitudes(): Observable<Solicitud[]> {
    return this.http.get<Solicitud[]>(`${this.api.getApiUrl()}/solicitudes/`, {
      withCredentials: true
    });
  }

  obtenerSolicitud(id: string): Observable<Solicitud> {
    return this.http.get<Solicitud>(`${this.api.getApiUrl()}/solicitudes/${id}`, {
      withCredentials: true
    });
  }

  crearSolicitud(solicitud: Partial<Solicitud>): Observable<Solicitud> {
    return this.http.post<Solicitud>(`${this.api.getApiUrl()}/solicitudes/`, solicitud, {
      withCredentials: true
    });
  }

  actualizarEstado(id: string, estado: string): Observable<Solicitud> {
    return this.http.patch<Solicitud>(`${this.api.getApiUrl()}/solicitudes/${id}/estado`, 
      { estado }, 
      { withCredentials: true }
    );
  }

  aprobarSolicitud(id: string): Observable<Solicitud> {
    return this.actualizarEstado(id, 'aprobada');
  }

  rechazarSolicitud(id: string): Observable<Solicitud> {
    return this.actualizarEstado(id, 'rechazada');
  }
}
