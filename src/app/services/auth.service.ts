import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { ApiService } from './api.service';

export interface Usuario {
  id: string;
  matricula: string;
  nombre: string;
  correo: string;
  rol: 'admin' | 'docente' | 'alumno';
  campus: string;
}

export interface LoginRequest {
  matricula: string;
  password: string;
  rol: 'admin' | 'docente' | 'alumno';
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private usuario$ = new BehaviorSubject<Usuario | null>(null);

  constructor(
    private http: HttpClient,
    private api: ApiService
  ) {
    this.cargarUsuarioActual();
  }

  login(credenciales: LoginRequest): Observable<Usuario> {
    return this.http.post<Usuario>(`${this.api.getApiUrl()}/auth/login`, credenciales, {
      withCredentials: true
    });
  }

  logout(): Observable<void> {
    return this.http.post<void>(`${this.api.getApiUrl()}/auth/logout`, {}, {
      withCredentials: true
    });
  }

  cargarUsuarioActual(): void {
    this.http.get<Usuario>(`${this.api.getApiUrl()}/auth/me`, {
      withCredentials: true
    }).subscribe(
      usuario => this.usuario$.next(usuario),
      () => this.usuario$.next(null)
    );
  }

  getUsuarioActual(): Observable<Usuario | null> {
    return this.usuario$.asObservable();
  }

  estaAutenticado(): boolean {
    return this.usuario$.value !== null;
  }
}
