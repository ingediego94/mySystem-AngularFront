import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms'; // Necesario para ngModel
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { useAsync } from '../../utils/async-handler';
import { firstValueFrom } from 'rxjs';
import { LoginRequest } from '../../models/auth.interface';

@Component({
  selector: 'app-login-form',
  standalone: true,
  // Importamos lo necesario para que el HTML funcione
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login-form.component.html',
  styleUrl: './login-form.component.css'
})
export class LoginFormComponent {
  // Inyecciones (Sustituye a useRouter y composables)
  private apiService = inject(ApiService);
  private router = inject(Router);
  
  // Utilidad de carga que creamos
  public loader = useAsync();

  // Signals para el estado (Sustituye a ref)
  message = signal<string>('');
  isError = signal<boolean>(false);

  // Objeto del formulario (Equivalente a formData ref)
  formData: LoginRequest = {
    email: '',
    password: ''
  };

  async handleSubmit() {
    this.message.set('');
    
    try {
      // Ejecutamos login usando el async-handler
      const response = await this.loader.run(
        firstValueFrom(this.apiService.login(this.formData))
      );

      // Guardamos la sesión (Igual que en tu código de Vue)
      localStorage.setItem('userSession', JSON.stringify(response));

      // Lógica de redirección por rol
      if (response.role === 1) {
        this.router.navigate(['/users-list']);
      } else {
        this.router.navigate(['/dashboard']);
      }

    } catch (error: any) {
      this.isError.set(true);
      this.message.set(error.error?.message || 'Error al iniciar sesión');
    }
  }
}