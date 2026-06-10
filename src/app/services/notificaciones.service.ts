import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface Notificacion {
  id: string;
  usuario_id: string;
  titulo: string;
  mensaje: string;
  tipo: string;
  leida: boolean;
  fecha_creacion: string;
}

@Injectable({
  providedIn: 'root'
})
export class NotificacionesService {
  constructor(
    private http: HttpClient,
    private api: ApiService
  ) { }

  obtenerNotificaciones(): Observable<Notificacion[]> {
    return this.http.get<Notificacion[]>(`${this.api.getApiUrl()}/notificaciones/`, {
      withCredentials: true
    });
  }

  marcarComoLeida(id: string): Observable<Notificacion> {
    return this.http.patch<Notificacion>(`${this.api.getApiUrl()}/notificaciones/${id}/leida`, {}, {
      withCredentials: true
    });
  }

  eliminarNotificacion(id: string): Observable<void> {
    return this.http.delete<void>(`${this.api.getApiUrl()}/notificaciones/${id}`, {
      withCredentials: true
    });
  }
}
