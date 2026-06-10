import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface Sala {
  id: string;
  nombre: string;
  capacidad: number;
  ubicacion: string;
  activa: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class SalasService {
  constructor(
    private http: HttpClient,
    private api: ApiService
  ) { }

  obtenerSalas(): Observable<Sala[]> {
    return this.http.get<Sala[]>(`${this.api.getApiUrl()}/salas/`, {
      withCredentials: true
    });
  }

  obtenerSala(id: string): Observable<Sala> {
    return this.http.get<Sala>(`${this.api.getApiUrl()}/salas/${id}`, {
      withCredentials: true
    });
  }

  crearSala(sala: Partial<Sala>): Observable<Sala> {
    return this.http.post<Sala>(`${this.api.getApiUrl()}/salas/`, sala, {
      withCredentials: true
    });
  }

  actualizarSala(id: string, sala: Partial<Sala>): Observable<Sala> {
    return this.http.patch<Sala>(`${this.api.getApiUrl()}/salas/${id}`, sala, {
      withCredentials: true
    });
  }

  eliminarSala(id: string): Observable<void> {
    return this.http.delete<void>(`${this.api.getApiUrl()}/salas/${id}`, {
      withCredentials: true
    });
  }
}
