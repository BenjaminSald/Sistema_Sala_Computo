// src/app/home/pages/landing/landing.ts
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

// ── Credenciales temporales de prueba ────────────────────────────────────────
// Cuando tengas backend real, este bloque desaparece y usas un AuthService
const USUARIOS_PRUEBA = [
  { usuario: 'admin',   password: 'admin123',   rol: 'admin'   },
  { usuario: 'docente', password: 'docente123', rol: 'docente' },
  { usuario: 'alumno',  password: 'alumno123',  rol: 'alumno'  },
];

@Component({
  selector: 'app-landing',
  imports: [CommonModule, FormsModule],
  templateUrl: './landing.html',
  styleUrl: './landing.css'
})
export class Landing {
  perfilSeleccionado = signal<'usuario' | 'admin'>('usuario');
  rolUsuario = signal<'docente' | 'alumno'>('docente');

  // Campos del formulario
  usuario = '';
  password = '';

  // Estado de error
  errorLogin = '';
  cargando = false;

  constructor(private router: Router) {}

  seleccionarPerfil(perfil: 'usuario' | 'admin') {
    this.perfilSeleccionado.set(perfil);
    this.errorLogin = '';
  }

  iniciarSesion() {
    this.errorLogin = '';

    // Validación de campos vacíos
    if (!this.usuario.trim()) {
      this.errorLogin = 'Ingresa tu matrícula o usuario.';
      return;
    }
    if (!this.password.trim()) {
      this.errorLogin = 'Ingresa tu contraseña.';
      return;
    }

    this.cargando = true;

    // Simula una petición al servidor (setTimeout de 500ms)
    setTimeout(() => {
      const encontrado = USUARIOS_PRUEBA.find(
        u => u.usuario === this.usuario.trim() && u.password === this.password
      );

      this.cargando = false;

      if (!encontrado) {
        this.errorLogin = 'Usuario o contraseña incorrectos.';
        return;
      }

      // Verificar que el rol coincide con el perfil seleccionado
      const esAdmin   = encontrado.rol === 'admin';
      const perfilAdmin = this.perfilSeleccionado() === 'admin';

      if (esAdmin && !perfilAdmin) {
        this.errorLogin = 'Ese usuario es administrador. Selecciona el perfil correcto.';
        return;
      }
      if (!esAdmin && perfilAdmin) {
        this.errorLogin = 'Ese usuario no es administrador.';
        return;
      }

      // Navegar según rol
      if (encontrado.rol === 'admin') {
        this.router.navigate(['/admin/dashboard']);
      } else if (encontrado.rol === 'docente') {
        this.router.navigate(['/docente/dashboard']);
      } else {
        this.router.navigate(['/alumno/dashboard']);
      }
    }, 500);
  }
}
