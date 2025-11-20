import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Credenciales válidas
  private readonly VALID_USERNAME = 'admin';
  private readonly VALID_PASSWORD = '1234';

  // Variables globales observables
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  private currentUserSubject = new BehaviorSubject<string>('');

  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private router: Router) {
    // Verificar si hay sesión guardada al iniciar
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      this.isAuthenticatedSubject.next(true);
      this.currentUserSubject.next(savedUser);
    }
  }

  // Método de validación - guarda el nombre de usuario ingresado
  login(username: string, password: string): boolean {
    console.log('Intentando login con:', username, password);
    
    if (username === this.VALID_USERNAME && password === this.VALID_PASSWORD) {
      // Guardar el nombre de usuario ingresado (no hardcodeado)
      this.isAuthenticatedSubject.next(true);
      this.currentUserSubject.next(username); // Guarda "admin" u otro usuario
      localStorage.setItem('currentUser', username);
      console.log('Login exitoso. Usuario:', username);
      return true;
    }
    
    console.log('Login fallido');
    return false;
  }

  // Cerrar sesión
  logout(): void {
    this.isAuthenticatedSubject.next(false);
    this.currentUserSubject.next('');
    localStorage.removeItem('currentUser');
    console.log('Sesión cerrada');
    this.router.navigate(['/login']);
  }

  // Verificar si está autenticado
  isLoggedIn(): boolean {
    return this.isAuthenticatedSubject.value;
  }

  // Obtener usuario actual
  getCurrentUser(): string {
    return this.currentUserSubject.value;
  }
}