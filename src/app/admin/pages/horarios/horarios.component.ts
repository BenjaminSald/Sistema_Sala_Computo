// admin/pages/horarios/horarios.component.ts
import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FormatHoraPipe } from './format-hora.pipe'; // 👈 agregar

export interface BloqueHorario {
  id: string; salaId: string; dia: number; hora: string; horaFin: string;
  materia: string; docente: string; grupo: string;
  estado: 'Activo' | 'Pendiente'; tipo: 'sala-completa' | 'individual'; maquina?: string;
}

@Component({
  selector: 'app-horarios',
  standalone: true,
  imports: [NgFor, NgIf, FormsModule, FormatHoraPipe],
  templateUrl: './horarios.component.html',
  styleUrls: ['./horarios.component.css']
})
export class HorariosComponent implements OnInit {
  salaActual: 'sala1' | 'sala2' = 'sala1';
  diasSemana = ['LUN 21', 'MAR 22', 'MIÉ 23', 'JUE 24', 'VIE 25'];
  horasGrid  = ['07:00','08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00'];

  horariosSala1: BloqueHorario[] = [
    { id:'h1', salaId:'sala1', dia:0, hora:'08:00', horaFin:'10:00', materia:'Bases de Datos',           docente:'Dr. Pacheco Jiménez', grupo:'404', estado:'Activo',   tipo:'sala-completa' },
    { id:'h2', salaId:'sala1', dia:1, hora:'10:00', horaFin:'12:00', materia:'Prog. Web',                docente:'Ing. Arellanes',      grupo:'404', estado:'Pendiente', tipo:'sala-completa' },
    { id:'h3', salaId:'sala1', dia:3, hora:'10:00', horaFin:'12:00', materia:'Sist. Op.',                docente:'Dr. Omar',            grupo:'504', estado:'Pendiente', tipo:'sala-completa' },
    { id:'h4', salaId:'sala1', dia:2, hora:'14:00', horaFin:'16:00', materia:'IA',                       docente:'Dr. Reyes',           grupo:'604', estado:'Pendiente', tipo:'individual' },
    { id:'h5', salaId:'sala1', dia:1, hora:'16:00', horaFin:'18:00', materia:'Compiladores / Prog. Web', docente:'Varios',              grupo:'',    estado:'Pendiente', tipo:'individual' },
  ];
  horariosSala2: BloqueHorario[] = [
    { id:'h6', salaId:'sala2', dia:2, hora:'08:00', horaFin:'10:00', materia:'Redes',       docente:'Dr. López',    grupo:'504', estado:'Activo',   tipo:'sala-completa' },
    { id:'h7', salaId:'sala2', dia:4, hora:'12:00', horaFin:'14:00', materia:'BD Avanzada', docente:'Mtra. García', grupo:'404', estado:'Pendiente', tipo:'individual' },
  ];

  get horariosActivos(): BloqueHorario[] {
    return this.salaActual === 'sala1' ? this.horariosSala1 : this.horariosSala2;
  }

  modalAbierto = false;
  tipoRegistro: 'sala' | 'individual' = 'sala';
  slotDia = 0; slotHora = '12:00'; slotHoraFin = '14:00'; modalSub = '';
  form = { materia: '', docente: '', grupo: '', estado: 'Pendiente', maquina: '' };
  diasNombre = ['Lunes','Martes','Miércoles','Jueves','Viernes'];

  ngOnInit(): void {}

  selectSala(sala: 'sala1' | 'sala2'): void { this.salaActual = sala; }

  getBloque(dia: number, hora: string): BloqueHorario | undefined {
    return this.horariosActivos.find(h => h.dia === dia && h.hora === hora);
  }

  abrirModal(): void { this.abrirModalConSlot(2, '12:00'); }

  abrirModalConSlot(dia: number, hora: string): void {
    this.slotDia  = dia;
    this.slotHora = hora;
    this.slotHoraFin = this.addHoras(hora, 2);
    this.modalSub = `${this.salaActual === 'sala1' ? 'Sala 1' : 'Sala 2'} · ${this.diasNombre[dia]} ${hora} — celda libre seleccionada`;
    this.tipoRegistro = 'sala';
    this.form = { materia:'', docente:'', grupo:'', estado:'Pendiente', maquina:'' };
    this.modalAbierto = true;
  }

  cerrarModal(): void { this.modalAbierto = false; }
  setTipo(tipo: 'sala' | 'individual'): void { this.tipoRegistro = tipo; }

  guardarHorario(): void {
    if (!this.form.materia.trim()) { alert('Ingresa el nombre de la materia.'); return; }
    const nuevo: BloqueHorario = {
      id: 'h' + Date.now(), salaId: this.salaActual,
      dia: this.slotDia, hora: this.slotHora, horaFin: this.slotHoraFin,
      materia: this.form.materia, docente: this.form.docente, grupo: this.form.grupo,
      estado: 'Pendiente', tipo: this.tipoRegistro === 'sala' ? 'sala-completa' : 'individual',
      maquina: this.form.maquina
    };
    (this.salaActual === 'sala1' ? this.horariosSala1 : this.horariosSala2).push(nuevo);
    this.cerrarModal();
  }

  formatHora(h: string): string {
    const [hh, mm] = h.split(':').map(Number);
    return `${hh % 12 || 12}:${mm.toString().padStart(2,'0')} ${hh < 12 ? 'a.m.' : 'p.m.'}`;
  }
  private addHoras(h: string, n: number): string {
    const [hh, mm] = h.split(':').map(Number);
    return `${(hh + n).toString().padStart(2,'0')}:${mm.toString().padStart(2,'0')}`;
  }
}
