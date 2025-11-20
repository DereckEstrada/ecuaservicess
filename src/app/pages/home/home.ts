import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
  modules = [
    { title: 'Gestión de Acceso', description: 'Descripción del módulo 1', icon: 'bi-grid', route: '/acceso' },
    { title: 'Módulo 2', description: 'Descripción del módulo 2', icon: 'bi-graph-up', route: '/modulo2' },
    { title: 'Módulo 3', description: 'Descripción del módulo 3', icon: 'bi-people', route: '/modulo3' },
    { title: 'Módulo 4', description: 'Descripción del módulo 4', icon: 'bi-gear', route: '/modulo4' }
  ];
}
