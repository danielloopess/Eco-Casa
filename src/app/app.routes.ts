
import { Routes } from '@angular/router';

// Aqui definimos os caminhos que o usuário pode acessar dentro do EcoCasa.
export const routes: Routes = [

  // Quando alguém acessar o endereço principal da aplicação,
  // redirecionamos automaticamente para o Dashboard.
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },

  // Rota da página principal, onde o usuário cadastra e gerencia seus hábitos.
  // O loadComponent carrega o componente Dashboard quando essa rota é acessada.
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./pages/dashboard/dashboard')
        .then(m => m.Dashboard)
  },

  // Rota da página de relatórios, onde são apresentados os resultados e indicadores.
  {
    path: 'reports',
    loadComponent: () =>
      import('./pages/reports/reports')
        .then(m => m.Reports)
  },

  // Rota da página de dicas, que apresenta sugestões de atitudes sustentáveis.
  {
    path: 'tips',
    loadComponent: () =>
      import('./pages/tips/tips')
        .then(m => m.Tips)
  }

];
