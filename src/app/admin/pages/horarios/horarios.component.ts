// admin/pages/horarios/horarios.component.ts
import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FormatHoraPipe } from './format-hora.pipe';
import { AdminDataService, BloqueHorario } from '../../services/admin-data.service';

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

  // Todos los horarios cargados desde la API
  todosLosHorarios: BloqueHorario[] = [];
  cargando = false;
  errorMsg = '';

  get horariosActivos(): BloqueHorario[] {
    return this.todosLosHorarios.filter(h => h.salaId === this.salaActual);
  }

  modalAbierto = false;
  tipoRegistro: 'sala' | 'individual' = 'sala';
  slotDia = 0; slotHora = '12:00'; slotHoraFin = '14:00'; modalSub = '';
  form = { materia: '', docente: '', grupo: '', maquina: '' };
  diasNombre = ['Lunes','Martes','Miércoles','Jueves','Viernes'];

  // Validaciones
  errores: { materia?: string; docente?: string } = {};

  constructor(private adminData: AdminDataService) {}

  ngOnInit(): void {
    this.cargarHorarios();
  }

  cargarHorarios(): void {
    this.cargando = true;
    this.errorMsg = '';
    this.adminData.getHorarios().subscribe({
      next: (data) => {
        this.todosLosHorarios = data;
        this.cargando = false;
      },
      error: () => {
        this.errorMsg = 'No se pudo conectar con el servidor. Verifica que JSON Server esté corriendo.';
        this.cargando = false;
      }
    });
  }

  selectSala(sala: 'sala1' | 'sala2'): void { this.salaActual = sala; }

  getBloque(dia: number, hora: string): BloqueHorario | undefined {
    return this.horariosActivos.find(h => h.dia === dia && h.hora === hora);
  }

  abrirModal(): void { this.abrirModalConSlot(2, '12:00'); }

  abrirModalConSlot(dia: number, hora: string): void {
    this.slotDia  = dia;
    this.slotHora = hora;
    this.slotHoraFin = this.addHoras(hora, 1);
    this.modalSub = `${this.salaActual === 'sala1' ? 'Sala 1' : 'Sala 2'} · ${this.diasNombre[dia]} ${hora} — celda libre seleccionada`;
    this.tipoRegistro = 'sala';
    this.form = { materia:'', docente:'', grupo:'', maquina:'' };
    this.errores = {};
    this.modalAbierto = true;
  }

  cerrarModal(): void { this.modalAbierto = false; }
  setTipo(tipo: 'sala' | 'individual'): void { this.tipoRegistro = tipo; }

  // ── Validación ──────────────────────────────────────────────────────────────
  private validar(): boolean {
    this.errores = {};
    if (!this.form.materia.trim()) {
      this.errores.materia = 'El nombre de la materia es obligatorio.';
    }
    if (this.tipoRegistro === 'sala' && !this.form.docente.trim()) {
      this.errores.docente = 'El nombre del docente es obligatorio.';
    }
    return Object.keys(this.errores).length === 0;
  }

  // ── Guardar en JSON Server ──────────────────────────────────────────────────
  guardarHorario(): void {
    if (!this.validar()) return;

    const nuevo: Omit<BloqueHorario, 'id'> = {
      salaId:   this.salaActual,
      dia:      this.slotDia,
      hora:     this.slotHora,
      horaFin:  this.slotHoraFin,
      materia:  this.form.materia.trim(),
      docente:  this.form.docente.trim(),
      grupo:    this.form.grupo.trim(),
      tipo:     this.tipoRegistro === 'sala' ? 'sala-completa' : 'individual',
      maquina:  this.form.maquina.trim()
    };

    this.adminData.addHorario(nuevo).subscribe({
      next: (guardado) => {
        this.todosLosHorarios.push(guardado);
        this.cerrarModal();
      },
      error: () => {
        alert('Error al guardar. Verifica que JSON Server esté corriendo en localhost:3000.');
      }
    });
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
