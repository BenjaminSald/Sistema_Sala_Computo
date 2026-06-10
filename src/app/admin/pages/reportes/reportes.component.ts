// admin/pages/reportes/reportes.component.ts
import { Component, OnInit } from '@angular/core';
import { NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reportes',
  standalone: true,
  imports: [NgFor, FormsModule],
  templateUrl: './reportes.component.html',
  styleUrls: ['./reportes.component.css']
})
export class ReportesComponent implements OnInit {
  periodo = 'Abril 2026';
  sala    = 'Todas';

stats = { solicitudesAtendidas: 0, equiposDanados: 0 };

usoDiario = [
  { dia:'Lun', pct:0 }, { dia:'Mar', pct:0 }, { dia:'Mié', pct:0 },
  { dia:'Jue', pct:0 }, { dia:'Vie', pct:0 }, { dia:'Sáb', pct:0 },
];

ocupacion = [
  { nombre:'Sala 1', pct:0, horas:0 },
  { nombre:'Sala 2', pct:0, horas:0 },
];

  ngOnInit(): void {}
}
