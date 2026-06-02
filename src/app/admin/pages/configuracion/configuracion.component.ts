// admin/pages/configuracion/configuracion.component.ts
import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Sala   { id:string; nombre:string; edificio:string; equipos:number; capacidad:number; activa:boolean; }
export interface Equipo { id:string; nombre:string; so:string; tipo:string; salaId:string; estado:'activo'|'dañado'; }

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

  salas: Sala[] = [
    { id:'sala1', nombre:'Sala 1 — Edificio de Ingeniería', edificio:'Ingeniería', equipos:30, capacidad:35, activa:true },
    { id:'sala2', nombre:'Sala B — Edificio de Ciencias',   edificio:'Ciencias',   equipos:25, capacidad:28, activa:true },
  ];

  equipos: Equipo[] = [
    { id:'eq01', nombre:'Máquina 01', so:'Windows', tipo:'Escritorio', salaId:'sala1', estado:'activo' },
    { id:'eq02', nombre:'Máquina 02', so:'Windows', tipo:'Escritorio', salaId:'sala1', estado:'activo' },
    { id:'eq03', nombre:'Máquina 03', so:'Windows', tipo:'Escritorio', salaId:'sala1', estado:'dañado' },
    { id:'eq04', nombre:'Máquina 04', so:'Windows', tipo:'Escritorio', salaId:'sala1', estado:'activo' },
    { id:'eq05', nombre:'Máquina 05', so:'Linux',   tipo:'Escritorio', salaId:'sala2', estado:'activo' },
    { id:'eq06', nombre:'Máquina 06', so:'Windows', tipo:'Escritorio', salaId:'sala2', estado:'activo' },
    { id:'eq07', nombre:'Máquina 07', so:'Windows', tipo:'Escritorio', salaId:'sala2', estado:'dañado' },
  ];

  get equiposMostrados(): Equipo[] {
    return this.mostrandoTodos ? this.equipos : this.equipos.slice(0, 2);
  }

  ngOnInit(): void {}

  setTab(tab: 'salas' | 'equipos'): void { this.tabActivo = tab; }
  toggleSala(sala: Sala): void { sala.activa = !sala.activa; }
  toggleEquipo(eq: Equipo): void { eq.estado = eq.estado === 'activo' ? 'dañado' : 'activo'; }

  nuevaSala(): void {
    const nombre = prompt('Nombre de la nueva sala:');
    if (!nombre) return;
    this.salas.push({ id:'sala'+Date.now(), nombre, edificio:'', equipos:0, capacidad:0, activa:true });
  }
  nuevoEquipo(): void {
    const nombre = prompt('Nombre del equipo (ej: Máquina 08):');
    if (!nombre) return;
    this.equipos.push({ id:'eq'+Date.now(), nombre, so:'Windows', tipo:'Escritorio', salaId:'sala1', estado:'activo' });
    this.mostrandoTodos = true;
  }
  cerrarSesion(): void {
    if (confirm('¿Cerrar sesión?')) window.location.href = '/';
  }
}
