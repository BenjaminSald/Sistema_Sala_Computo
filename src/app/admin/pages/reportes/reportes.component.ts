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

  stats = { solicitudesAtendidas: 248, equiposDanados: 4 };

  usoDiario = [
    { dia:'Lun', pct:72 }, { dia:'Mar', pct:88 }, { dia:'Mié', pct:95 },
    { dia:'Jue', pct:90 }, { dia:'Vie', pct:65 }, { dia:'Sáb', pct:20 },
  ];

  ocupacion = [
    { nombre:'Sala 1', pct:93, horas:140 },
    { nombre:'Sala 2', pct:78, horas:112 },
  ];

  ngOnInit(): void {}
}
