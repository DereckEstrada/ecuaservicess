import { Component, Inject, OnInit } from '@angular/core';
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

export interface DialogData {
  accion: string;
  acceso?: any;
}

@Component({
  selector: 'app-formulario-acceso',
  imports: [CommonModule , MatTableModule
    , MatButtonModule
    , MatIconModule
    , MatFormFieldModule
    , MatInputModule
    , MatDialogModule
    , MatCardModule
    , MatSelectModule
    , MatDatepickerModule
    , MatNativeDateModule
    , MatTooltipModule, ReactiveFormsModule],
  templateUrl: './formulario-acceso.html',
  styleUrls: ['./formulario-acceso.css']
})
export class FormularioAcceso implements OnInit {
  accesoForm: FormGroup;
  tituloDialog: string;

  roles: string[] = ['Administrador', 'Supervisor', 'Operador', 'Guardia'];
  departamentos: string[] = [
    'Tecnología',
    'Seguridad',
    'Monitoreo',
    'Acceso Principal',
    'Incidentes',
    'Control de Acceso',
    'Perímetro Norte',
    'Perímetro Sur',
    'Recursos Humanos',
    'Administración'
  ];
  estados: string[] = ['Activo', 'Inactivo'];

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<FormularioAcceso>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData
  ) {
    this.tituloDialog = data.accion === 'editar' ? 'Editar Acceso' : 'Nuevo Acceso';

    this.accesoForm = this.fb.group({
      nombreCompleto: ['', [Validators.required, Validators.minLength(5)]],
      cedula: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      rol: ['', Validators.required],
      departamento: ['', Validators.required],
      fechaRegistro: [new Date(), Validators.required],
      estado: ['Activo', Validators.required]
    });
  }

  ngOnInit(): void {
    if (this.data.accion === 'editar' && this.data.acceso) {
      this.accesoForm.patchValue({
        nombreCompleto: this.data.acceso.nombreCompleto,
        cedula: this.data.acceso.cedula,
        rol: this.data.acceso.rol,
        departamento: this.data.acceso.departamento,
        fechaRegistro: this.data.acceso.fechaRegistro,
        estado: this.data.acceso.estado
      });
    }
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  guardar(): void {
    if (this.accesoForm.valid) {
      this.dialogRef.close(this.accesoForm.value);
    } else {
      Object.keys(this.accesoForm.controls).forEach(key => {
        this.accesoForm.get(key)?.markAsTouched();
      });
    }
  }

  getErrorMessage(campo: string): string {
    const control = this.accesoForm.get(campo);

    if (control?.hasError('required')) {
      return 'Este campo es obligatorio';
    }

    if (campo === 'nombreCompleto' && control?.hasError('minlength')) {
      return 'El nombre debe tener al menos 5 caracteres';
    }

    if (campo === 'cedula' && control?.hasError('pattern')) {
      return 'La cédula debe tener 10 dígitos';
    }

    return '';
  }
}
