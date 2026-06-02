// admin/services/admin.service.ts
// Servicio central para datos y estado del módulo admin

export interface Sala {
  id: string;
  nombre: string;
  edificio: string;
  equipos: number;
  capacidad: number;
  activa: boolean;
}

export interface Equipo {
  id: string;
  nombre: string;
  so: string;
  tipo: string;
  salaId: string;
  estado: 'activo' | 'dañado';
}

export interface HorarioBloque {
  id: string;
  salaId: string;
  dia: number; // 0=Lun … 4=Vie
  horaInicio: string;
  horaFin: string;
  materia: string;
  docente: string;
  grupo: string;
  estado: 'Activo' | 'Pendiente' | 'Libre';
  tipo: 'sala-completa' | 'individual';
  maquina?: string;
}

export interface Solicitud {
  id: string;
  solicitanteIniciales: string;
  solicitanteNombre: string;
  rolSolicitante: 'Docente' | 'Alumno';
  salaId: string;
  horario: string;
  materia: string;
  grupo: string;
  hace: string;
  estado: 'pendiente' | 'aprobada' | 'rechazada' | 'cancelada';
  horarioPreAsignado?: boolean;
  conflicto?: string;
  prioritaria?: boolean;
}

export const SALAS: Sala[] = [
  { id: 'sala1', nombre: 'Sala 1 — Principal', edificio: 'Edificio de Ingeniería', equipos: 30, capacidad: 35, activa: true },
  { id: 'sala2', nombre: 'Sala 2 — Secundaria', edificio: 'Edificio de Ciencias',   equipos: 25, capacidad: 28, activa: true },
];

export const EQUIPOS: Equipo[] = [
  { id: 'eq01', nombre: 'Máquina 01', so: 'Windows', tipo: 'Escritorio', salaId: 'sala1', estado: 'activo' },
  { id: 'eq02', nombre: 'Máquina 02', so: 'Windows', tipo: 'Escritorio', salaId: 'sala1', estado: 'activo' },
  { id: 'eq03', nombre: 'Máquina 03', so: 'Windows', tipo: 'Escritorio', salaId: 'sala1', estado: 'dañado' },
  { id: 'eq04', nombre: 'Máquina 04', so: 'Windows', tipo: 'Escritorio', salaId: 'sala1', estado: 'activo' },
  { id: 'eq05', nombre: 'Máquina 05', so: 'Linux',   tipo: 'Escritorio', salaId: 'sala2', estado: 'activo' },
];

export const HORARIOS: HorarioBloque[] = [
  { id:'h1', salaId:'sala1', dia:0, horaInicio:'08:00', horaFin:'10:00', materia:'Bases de Datos',  docente:'Dr. Pacheco Jiménez', grupo:'404', estado:'Activo',   tipo:'sala-completa' },
  { id:'h2', salaId:'sala1', dia:1, horaInicio:'10:00', horaFin:'12:00', materia:'Prog. Web',       docente:'Ing. Arellanes',      grupo:'404', estado:'Pendiente', tipo:'sala-completa' },
  { id:'h3', salaId:'sala1', dia:3, horaInicio:'10:00', horaFin:'12:00', materia:'Sist. Op.',       docente:'Dr. Omar',            grupo:'504', estado:'Pendiente', tipo:'sala-completa' },
  { id:'h4', salaId:'sala1', dia:2, horaInicio:'14:00', horaFin:'16:00', materia:'IA',              docente:'Dr. Reyes',           grupo:'604', estado:'Pendiente', tipo:'individual' },
  { id:'h5', salaId:'sala1', dia:1, horaInicio:'16:00', horaFin:'18:00', materia:'Compiladores / Progr. Web', docente:'Varios', grupo:'', estado:'Pendiente', tipo:'individual' },
];

export const SOLICITUDES: Solicitud[] = [
  { id:'s1', solicitanteIniciales:'PM', solicitanteNombre:'Dr. Pedro Martínez',     rolSolicitante:'Docente', salaId:'sala1', horario:'Sala 1 · Miércoles 14:00–16:00', materia:'Compiladores', grupo:'704', hace:'Hace 5 min',  estado:'aprobada',  horarioPreAsignado:true },
  { id:'s2', solicitanteIniciales:'SG', solicitanteNombre:'Al. Sandra García Gomez',rolSolicitante:'Alumno',  salaId:'sala2', horario:'Sala 2 · Jueves 07:00–09:00',    materia:'Algoritmos',   grupo:'204', hace:'Hace 30 min', estado:'aprobada' },
  { id:'s3', solicitanteIniciales:'LC', solicitanteNombre:'Lic. Laura Cruz',         rolSolicitante:'Docente', salaId:'sala1', horario:'Sala 1 · Viernes 10:00–12:00',   materia:'Diseño Web',   grupo:'704', hace:'Hace 1 hr',   estado:'aprobada',  horarioPreAsignado:true },
  { id:'s4', solicitanteIniciales:'JR', solicitanteNombre:'Dr. Jorge Ruiz',          rolSolicitante:'Docente', salaId:'sala1', horario:'Sala A · Lunes 12:00–14:00',     materia:'Redes',        grupo:'404', hace:'Hace 20 min', estado:'pendiente', conflicto:'Conflicto con Materia: Prog' },
  { id:'s5', solicitanteIniciales:'MH', solicitanteNombre:'Mtra. María Hdez',        rolSolicitante:'Docente', salaId:'sala1', horario:'Sala A · Lunes 12:00–13:00',     materia:'Prog.',        grupo:'',    hace:'Hace 40 min', estado:'pendiente', conflicto:'Conflicto con Materia: Redes', prioritaria:true, horarioPreAsignado:true },
];
