import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing',
  imports: [CommonModule],
  templateUrl: './landing.html',
  styleUrl: './landing.css'
})
export class Landing {

  perfilSeleccionado = signal<'usuario' | 'admin'>('usuario');

  constructor(private router: Router) {}

  seleccionarPerfil(perfil: 'usuario' | 'admin') {
    this.perfilSeleccionado.set(perfil);
  }

  iniciarSesion() {
    if (this.perfilSeleccionado() === 'admin') {
      this.router.navigate(['/admin/dashboard']);
    } else {
      this.router.navigate(['/docente/dashboard']);
    }
  }
}