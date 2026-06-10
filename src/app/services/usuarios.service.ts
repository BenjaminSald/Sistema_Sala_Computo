import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface UsuarioFull {
  id: string;
  matricula: string;
  nombre: string;
  correo: string;
  rol: string;
  campus: string;
  notif_email: boolean;
  notif_recordatorio: boolean;
  activo: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {
  constructor(
    private http: HttpClient,
    private api: ApiService
  ) { }

  obtenerUsuarios(): Observable<UsuarioFull[]> {
    return this.http.get<UsuarioFull[]>(`${this.api.getApiUrl()}/usuarios/`, {
      withCredentials: true
    });
  }

  obtenerUsuario(id: string): Observable<UsuarioFull> {
    return this.http.get<UsuarioFull>(`${this.api.getApiUrl()}/usuarios/${id}`, {
      withCredentials: true
    });
  }

  crearUsuario(usuario: Partial<UsuarioFull>): Observable<UsuarioFull> {
    return this.http.post<UsuarioFull>(`${this.api.getApiUrl()}/usuarios/`, usuario, {
      withCredentials: true
    });
  }

  actualizarUsuario(id: string, usuario: Partial<UsuarioFull>): Observable<UsuarioFull> {
    return this.http.patch<UsuarioFull>(`${this.api.getApiUrl()}/usuarios/${id}`, usuario, {
      withCredentials: true
    });
  }

  activarDesactivar(id: string, activo: boolean): Observable<UsuarioFull> {
    return this.http.patch<UsuarioFull>(`${this.api.getApiUrl()}/usuarios/${id}/activar`, 
      { activo }, 
      { withCredentials: true }
    );
  }

  obtenerPerfil(): Observable<UsuarioFull> {
    return this.http.get<UsuarioFull>(`${this.api.getApiUrl()}/perfil/`, {
      withCredentials: true
    });
  }

  actualizarPerfil(usuario: Partial<UsuarioFull>): Observable<UsuarioFull> {
    return this.http.patch<UsuarioFull>(`${this.api.getApiUrl()}/perfil/`, usuario, {
      withCredentials: true
    });
  }
}
