import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AlumnoSidebar } from '../alumno-sidebar/alumno-sidebar';
import { AlumnoNavbar } from '../alumno-navbar/alumno-navbar';

@Component({
  selector: 'app-alumno-layout',
  imports: [RouterOutlet, AlumnoSidebar, AlumnoNavbar],
  templateUrl: './alumno-layout.html',
  styleUrl: './alumno-layout.css'
})
export class AlumnoLayout {}