import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Bloque {
  materia: string;
  docente: string;
  estado: 'activo' | 'pendiente' | 'libre';
  tipo: 'completo' | 'individual';
}

interface Solicitud {
  materia: string;
  grupo: string;
  tipoSala: 'completo' | 'individual';
  maquina: string;
}

@Component({
  selector: 'app-horarios',
  imports: [CommonModule, FormsModule],
  templateUrl: './horarios.html',
  styleUrl: './horarios.css'
})
export class Horarios {

  salaActiva = signal<'sala1' | 'sala2'>('sala1');
  semana = 'Abr 21–25';

  modalVisible = signal(false);
  celdaSeleccionada = signal<{ dia: string; hora: string } | null>(null);

  solicitud: Solicitud = {
    materia: '',
    grupo: '',
    tipoSala: 'completo',
    maquina: '',
  };

  dias = ['LUN 21', 'MAR 22', 'MIÉ 23', 'JUE 24', 'VIE 25'];
  horas = ['07:00', '08:00', '09:00', '10:00', '11:00', '12:00',
           '13:00', '14:00', '15:00', '16:00'];

  bloques: Record<string, Bloque> = {
    'LUN 21-08:00': { materia: 'Bases de Datos', docente: 'Dr. Pacheco Jiménez', estado: 'activo',   tipo: 'completo'  },
    'MAR 22-10:00': { materia: 'Prog. Web',      docente: 'Ing. Arellanes',      estado: 'pendiente', tipo: 'completo'  },
    'JUE 24-10:00': { materia: 'Sist. Op.',      docente: 'Dr. Omar',            estado: 'pendiente', tipo: 'completo'  },
    'MIÉ 23-14:00': { materia: 'IA',             docente: '',                    estado: 'pendiente', tipo: 'individual'},
    'MAR 22-16:00': { materia: 'Compiladores',   docente: 'Prog. Web',           estado: 'pendiente', tipo: 'individual'},
  };

  getBloque(dia: string, hora: string): Bloque | null {
    return this.bloques[`${dia}-${hora}`] || null;
  }

  seleccionarCelda(dia: string, hora: string) {
    if (this.getBloque(dia, hora)) return;
    this.celdaSeleccionada.set({ dia, hora });
    this.solicitud = { materia: '', grupo: '', tipoSala: 'completo', maquina: '' };
    this.modalVisible.set(true);
  }

  cerrarModal() {
    this.modalVisible.set(false);
    this.celdaSeleccionada.set(null);
  }

  guardarSolicitud() {
    const celda = this.celdaSeleccionada();
    if (!celda || !this.solicitud.materia || !this.solicitud.grupo) return;

    this.bloques[`${celda.dia}-${celda.hora}`] = {
      materia: this.solicitud.materia,
      docente: 'Dr. Diego Méndez',
      estado: 'pendiente',
      tipo: this.solicitud.tipoSala,
    };

    this.cerrarModal();
  }
}