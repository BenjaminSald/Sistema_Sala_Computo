import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DocenteSidebar } from '../docente-sidebar/docente-sidebar';
import { DocenteNavbar } from '../docente-navbar/docente-navbar';

@Component({
  selector: 'app-docente-layout',
  imports: [RouterOutlet, DocenteSidebar, DocenteNavbar],
  templateUrl: './docente-layout.html',
  styleUrl: './docente-layout.css'
})
export class DocenteLayout {}