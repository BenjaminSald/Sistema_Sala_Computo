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
    nombre: 'Benjamín Pinson Pineda',
    iniciales: 'BP',
    rol: 'Alumno · Ingeniería en Computación',
    matricula: '20210342',
    correo: 'd.mendez@unistmo.edu.mx',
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