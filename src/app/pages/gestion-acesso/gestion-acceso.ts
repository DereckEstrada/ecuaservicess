import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { FormularioAcceso } from './formulario-acceso/formulario-acceso';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDialogModule } from '@angular/material/dialog';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CommonModule } from '@angular/common';

export interface AccesoUsuario {
  id: number;
  nombreCompleto: string;
  cedula: string;
  rol: string;
  departamento: string;
  fechaRegistro: Date;
  estado: string;
}

@Component({
  selector: 'app-gestion-acceso',
  imports: [CommonModule,
    MatTableModule
    , MatButtonModule
    , MatIconModule
    , MatFormFieldModule
    , MatInputModule
    , MatDialogModule
    , MatCardModule
    , MatSelectModule
    , MatDatepickerModule
    , MatNativeDateModule
    , MatTooltipModule],
  templateUrl: './gestion-acceso.html',
  styleUrls: ['./gestion-acceso.css'],
})
export class GestionAcceso implements OnInit {
  displayedColumns: string[] = ['id', 'nombreCompleto', 'cedula', 'rol', 'departamento', 'fechaRegistro', 'estado', 'acciones'];
  dataSource: MatTableDataSource<AccesoUsuario>;

  accesos: AccesoUsuario[] = [
    {
      id: 1,
      nombreCompleto: 'Juan Carlos Pérez López',
      cedula: '0923456789',
      rol: 'Administrador',
      departamento: 'Tecnología',
      fechaRegistro: new Date('2024-01-15'),
      estado: 'Activo'
    },
    {
      id: 2,
      nombreCompleto: 'María Fernanda García Torres',
      cedula: '0934567890',
      rol: 'Supervisor',
      departamento: 'Seguridad',
      fechaRegistro: new Date('2024-02-20'),
      estado: 'Activo'
    },
    {
      id: 3,
      nombreCompleto: 'Roberto Antonio Méndez Silva',
      cedula: '0945678901',
      rol: 'Operador',
      departamento: 'Monitoreo',
      fechaRegistro: new Date('2024-03-10'),
      estado: 'Inactivo'
    },
    {
      id: 4,
      nombreCompleto: 'Ana Patricia Rodríguez Vera',
      cedula: '0956789012',
      rol: 'Guardia',
      departamento: 'Acceso Principal',
      fechaRegistro: new Date('2024-04-05'),
      estado: 'Activo'
    },
    {
      id: 5,
      nombreCompleto: 'Carlos Eduardo Salinas Mora',
      cedula: '0967890123',
      rol: 'Supervisor',
      departamento: 'Incidentes',
      fechaRegistro: new Date('2024-05-12'),
      estado: 'Activo'
    },
    {
      id: 6,
      nombreCompleto: 'Luisa María Ortega Castro',
      cedula: '0978901234',
      rol: 'Operador',
      departamento: 'Control de Acceso',
      fechaRegistro: new Date('2024-06-18'),
      estado: 'Activo'
    },
    {
      id: 7,
      nombreCompleto: 'Diego Fernando Vásquez Luna',
      cedula: '0989012345',
      rol: 'Guardia',
      departamento: 'Perímetro Norte',
      fechaRegistro: new Date('2024-07-22'),
      estado: 'Inactivo'
    }
  ];

  constructor(public dialog: MatDialog) {
    this.dataSource = new MatTableDataSource(this.accesos);
  }

  ngOnInit(): void {
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  agregarAcceso() {
    const dialogRef = this.dialog.open(FormularioAcceso, {
      width: '600px',
      data: { accion: 'agregar' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const nuevoId = Math.max(...this.accesos.map(a => a.id)) + 1;
        const nuevoAcceso = { ...result, id: nuevoId };
        this.accesos.push(nuevoAcceso);
        this.dataSource.data = this.accesos;
      }
    });
  }

  editarAcceso(acceso: AccesoUsuario) {
    const dialogRef = this.dialog.open(FormularioAcceso, {
      width: '600px',
      data: { accion: 'editar', acceso: { ...acceso } }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const index = this.accesos.findIndex(a => a.id === acceso.id);
        if (index !== -1) {
          this.accesos[index] = { ...result, id: acceso.id };
          this.dataSource.data = this.accesos;
        }
      }
    });
  }

  eliminarAcceso(acceso: AccesoUsuario) {
    if (confirm(`¿Está seguro de eliminar el acceso de ${acceso.nombreCompleto}?`)) {
      const index = this.accesos.findIndex(a => a.id === acceso.id);
      if (index !== -1) {
        this.accesos.splice(index, 1);
        this.dataSource.data = this.accesos;
      }
    }
  }
}
