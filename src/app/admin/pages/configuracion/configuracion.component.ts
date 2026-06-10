// admin/pages/configuracion/configuracion.component.ts
import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminDataService, Sala, Equipo } from '../../services/admin-data.service';

@Component({
  selector: 'app-configuracion',
  standalone: true,
  imports: [NgFor, NgIf, FormsModule],
  templateUrl: './configuracion.component.html',
  styleUrls: ['./configuracion.component.css']
})
export class ConfiguracionComponent implements OnInit {

  tabActivo: 'salas' | 'equipos' = 'salas';
  mostrandoTodos = false;
  prefs = { vistaPublica: false };
  cargando = false;
  errorMsg = '';

  salas:  Sala[]   = [];
  equipos: Equipo[] = [];

  // ── Modal Nueva Sala ──────────────────────────────────────────────────────
  modalSalaAbierto = false;
  formSala = { nombre: '', edificio: '', capacidad: 0 };
  erroresSala: { nombre?: string; edificio?: string; capacidad?: string } = {};

  // ── Modal Nuevo Equipo ────────────────────────────────────────────────────
  modalEquipoAbierto = false;
  formEquipo = { nombre: '', so: 'Windows', tipo: 'Escritorio', salaId: 'sala1' };
  erroresEquipo: { nombre?: string } = {};

  get equiposMostrados(): Equipo[] {
    return this.mostrandoTodos ? this.equipos : this.equipos.slice(0, 5);
  }

  constructor(private adminData: AdminDataService) {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.cargando = true;
    this.adminData.getSalas().subscribe({
      next: (data) => { this.salas = data; this.cargando = false; },
      error: () => {
        this.errorMsg = 'No se pudo conectar con el servidor.';
        this.cargando = false;
      }
    });
    this.adminData.getEquipos().subscribe({
      next: (data) => { this.equipos = data; },
      error: () => {}
    });
  }

  setTab(tab: 'salas' | 'equipos'): void { this.tabActivo = tab; }

  // ── Toggle activa/inactiva ───────────────────────────────────────────────
  toggleSala(sala: Sala): void {
    const actualizada = { ...sala, activa: !sala.activa };
    this.adminData.updateSala(actualizada).subscribe({
      next: () => { sala.activa = !sala.activa; },
      error: () => { alert('Error al actualizar sala.'); }
    });
  }

  // ── Toggle activo/dañado ─────────────────────────────────────────────────
  toggleEquipo(eq: Equipo): void {
    const nuevoEstado: 'activo' | 'dañado' = eq.estado === 'activo' ? 'dañado' : 'activo';
    const actualizado = { ...eq, estado: nuevoEstado };
    this.adminData.updateEquipo(actualizado).subscribe({
      next: () => { eq.estado = nuevoEstado; },
      error: () => { alert('Error al actualizar equipo.'); }
    });
  }

  // ── Nueva Sala ────────────────────────────────────────────────────────────
  abrirModalSala(): void {
    this.formSala = { nombre: '', edificio: '', capacidad: 0 };
    this.erroresSala = {};
    this.modalSalaAbierto = true;
  }
  cerrarModalSala(): void { this.modalSalaAbierto = false; }

  private validarSala(): boolean {
    this.erroresSala = {};
    if (!this.formSala.nombre.trim())    this.erroresSala.nombre   = 'El nombre es obligatorio.';
    if (!this.formSala.edificio.trim())  this.erroresSala.edificio = 'El edificio es obligatorio.';
    if (this.formSala.capacidad <= 0)    this.erroresSala.capacidad = 'La capacidad debe ser mayor a 0.';
    return Object.keys(this.erroresSala).length === 0;
  }

  guardarSala(): void {
    if (!this.validarSala()) return;
    const nueva: Omit<Sala, 'id'> = {
      nombre:    this.formSala.nombre.trim(),
      edificio:  this.formSala.edificio.trim(),
      equipos:   0,
      capacidad: this.formSala.capacidad,
      activa:    true
    };
    this.adminData.addSala(nueva).subscribe({
      next: (guardada) => { this.salas.push(guardada); this.cerrarModalSala(); },
      error: () => { alert('Error al guardar sala.'); }
    });
  }

  // ── Nuevo Equipo ──────────────────────────────────────────────────────────
  abrirModalEquipo(): void {
    this.formEquipo = { nombre: '', so: 'Windows', tipo: 'Escritorio', salaId: 'sala1' };
    this.erroresEquipo = {};
    this.modalEquipoAbierto = true;
  }
  cerrarModalEquipo(): void { this.modalEquipoAbierto = false; }

  private validarEquipo(): boolean {
    this.erroresEquipo = {};
    if (!this.formEquipo.nombre.trim()) this.erroresEquipo.nombre = 'El nombre del equipo es obligatorio.';
    return Object.keys(this.erroresEquipo).length === 0;
  }

  guardarEquipo(): void {
    if (!this.validarEquipo()) return;
    const nuevo: Omit<Equipo, 'id'> = {
      nombre: this.formEquipo.nombre.trim(),
      so:     this.formEquipo.so,
      tipo:   this.formEquipo.tipo,
      salaId: this.formEquipo.salaId,
      estado: 'activo'
    };
    this.adminData.addEquipo(nuevo).subscribe({
      next: (guardado) => {
        this.equipos.push(guardado);
        this.mostrandoTodos = true;
        this.cerrarModalEquipo();
      },
      error: () => { alert('Error al guardar equipo.'); }
    });
  }

  cerrarSesion(): void {
    if (confirm('¿Cerrar sesión?')) window.location.href = '/';
  }
}
