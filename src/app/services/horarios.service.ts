import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface Horario {
  id: string;
  sala_id: string;
  dia_semana: number;
  hora_inicio: string;
  hora_fin: string;
  disponible: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class HorariosService {
  constructor(
    private http: HttpClient,
    private api: ApiService
  ) { }

  obtenerHorarios(salaId?: string): Observable<Horario[]> {
    const url = salaId 
      ? `${this.api.getApiUrl()}/horarios/?sala_id=${salaId}`
      : `${this.api.getApiUrl()}/horarios/`;
    return this.http.get<Horario[]>(url, {
      withCredentials: true
    });
  }

  crearHorario(horario: Partial<Horario>): Observable<Horario> {
    return this.http.post<Horario>(`${this.api.getApiUrl()}/horarios/`, horario, {
      withCredentials: true
    });
  }

  actualizarHorario(id: string, horario: Partial<Horario>): Observable<Horario> {
    return this.http.patch<Horario>(`${this.api.getApiUrl()}/horarios/${id}`, horario, {
      withCredentials: true
    });
  }

  eliminarHorario(id: string): Observable<void> {
    return this.http.delete<void>(`${this.api.getApiUrl()}/horarios/${id}`, {
      withCredentials: true
    });
  }
}
