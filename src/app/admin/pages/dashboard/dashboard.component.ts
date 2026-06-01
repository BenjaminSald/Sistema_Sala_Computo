import { CommonModule, DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { AdminService } from '../../services/admin.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,

  imports: [
    CommonModule,
    DatePipe
  ],

  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {

  today = new Date();

  constructor(
    public adminService: AdminService
  ) {}

}