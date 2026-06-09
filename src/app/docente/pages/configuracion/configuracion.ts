import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-configuracion',
  imports: [CommonModule, FormsModule],
  templateUrl: './configuracion.html',
  styleUrl: './configuracion.css'
})
export class Configuracion {

  usuario = {
    nombre: 'Benajamín Pinzon Tapia',
    iniciales: 'BP',
    rol: 'Docente · Ingeniería en Computación',
    matricula: 'DOC-2019-0342',
    correo: 'bp.tapia@unistmo.edu.mx',
    campus: 'Tehuantepec',
  };

  notificaciones = {
    porCorreo: signal(true),
    recordatorios: signal(true),
  };

  guardado = signal(false);

  guardarCambios() {
    this.guardado.set(true);
    setTimeout(() => this.guardado.set(false), 2500);
  }
}