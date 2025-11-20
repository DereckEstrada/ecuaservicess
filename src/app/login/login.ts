import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginForm: FormGroup;
  errorMessage: string = '';
  showError: boolean = false;
  showSuccess: boolean = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(1)]]
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      Object.keys(this.loginForm.controls).forEach(key => {
        this.loginForm.get(key)?.markAsTouched();
      });
      this.showError = true;
      this.errorMessage = 'Por favor, complete todos los campos correctamente.';
      return;
    }

    const username = this.loginForm.get('username')?.value?.trim();
    const password = this.loginForm.get('password')?.value;

    console.log('Intentando login con:', { username, password });

    if (this.authService.login(username, password)) {
      this.showSuccess = true;
      this.showError = false;
      this.errorMessage = '';
      
      setTimeout(() => {
        this.router.navigate(['/home']);
      }, 1500);
    } else {
      this.showError = true;
      this.showSuccess = false;
      this.errorMessage = 'Error en credenciales. Usuario o contraseña incorrectos.';
      this.loginForm.patchValue({ password: '' });
    }
  }
}
