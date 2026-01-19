import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    // Usamos loadComponent para implementar Lazy Loading profesional
    loadComponent: () => import('./components/login-form/login-form.component')
        .then(m => m.LoginFormComponent)
  }
//   {
//     path: 'register',
//     loadComponent: () => import('./pages/register-form').then(m => m.RegisterFormComponent)
//   },
//   {
//     path: 'dashboard',
//     loadComponent: () => import('./pages/dashboard').then(m => m.DashboardPage)
//   },
//   {
//     path: 'users-list',
//     loadComponent: () => import('./pages/users-list').then(m => m.UsersListPage)
//   },
//   {
//     path: '**', // Comodín para rutas no encontradas (404)
//     redirectTo: 'login'
//   }
];