import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { 
  RegisterRequest, 
  LoginRequest, 
  AuthResponse, 
  UserListItem 
} from '../models/auth.interface';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  // 1. Inyección de dependencias moderna (Angular 21.x)
  private readonly http = inject(HttpClient);
  
  // 2. URL base desde los environments
  private readonly baseUrl = environment.apiUrl;

  /**
   * Registro de nuevos usuarios
   * param data Objeto con los datos de registro (name, lastName, email, password)
   */
  register(data: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/Auth/register`, data);
  }

  /**
   * Autenticación de usuarios
   * param credentials Credenciales de acceso (email, password)
   */
  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/Auth/login`, credentials);
  }

  /**
   * Obtiene la lista completa de usuarios
   * Retorna un Observable de un arreglo de UserListItem
   */
  getAllUsers(): Observable<UserListItem[]> {
    return this.http.get<UserListItem[]>(`${this.baseUrl}/User/getAll`);
  }
  
}