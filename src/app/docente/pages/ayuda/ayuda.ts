import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Pregunta {
  pregunta: string;
  respuesta: string;
  abierta: boolean;
}

@Component({
  selector: 'app-ayuda',
  imports: [CommonModule, FormsModule],
  templateUrl: './ayuda.html',
  styleUrl: './ayuda.css'
})
export class Ayuda {

  mensajeAdmin = '';
  reporteProblema = '';

  modalContacto = signal(false);
  modalReporte = signal(false);
  mensajeEnviado = signal(false);

  preguntas: Pregunta[] = [
    {
      pregunta: '¿Con cuánta anticipación puedo solicitar una sala?',
      respuesta: 'Puedes realizar solicitudes con hasta 2 semanas de anticipación. Las solicitudes urgentes del mismo día deben ser aprobadas directamente por el administrador.',
      abierta: true,
    },
    {
      pregunta: '¿Qué hago si mi solicitud fue rechazada?',
      respuesta: 'Revisa el motivo del rechazo en la sección de Notificaciones. Puedes hacer una nueva solicitud eligiendo un horario diferente o contactar al administrador para más información.',
      abierta: false,
    },
    {
      pregunta: '¿Puedo cancelar una reservación ya aprobada?',
      respuesta: 'Sí, puedes cancelar una reservación aprobada desde la sección de Notificaciones o desde tu Panel principal, siempre que sea con al menos 1 hora de anticipación.',
      abierta: false,
    },
    {
      pregunta: '¿Cuántas solicitudes puedo tener activas al mismo tiempo?',
      respuesta: 'Puedes tener hasta 3 solicitudes activas simultáneamente. Las solicitudes canceladas o rechazadas no cuentan para este límite.',
      abierta: false,
    },
  ];

  togglePregunta(index: number) {
    this.preguntas[index].abierta = !this.preguntas[index].abierta;
  }

  enviarMensaje() {
    if (!this.mensajeAdmin.trim()) return;
    this.mensajeAdmin = '';
    this.mensajeEnviado.set(true);
    setTimeout(() => {
      this.mensajeEnviado.set(false);
      this.modalContacto.set(false);
    }, 2000);
  }

  enviarReporte() {
    if (!this.reporteProblema.trim()) return;
    this.reporteProblema = '';
    this.modalReporte.set(false);
  }
}