import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './core/guards/auth.guard';
import { MainLayout } from './layouts/main-layout/main-layout';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },

  // Login module
  {
    path: 'login',
    canActivate: [guestGuard],
    title: 'Login · Call Agent',
    loadComponent: () => import('./pages/login/login').then((m) => m.Login),
  },

  // Authenticated area
  {
    path: '',
    component: MainLayout,
    canActivate: [authGuard],
    children: [
      // Dashboard module
      {
        path: 'dashboard',
        title: 'Dashboard · Call Agent',
        loadComponent: () => import('./pages/dashboard/dashboard').then((m) => m.Dashboard),
      },
      // AI Agent module
      {
        path: 'agents',
        loadChildren: () => import('./pages/agents/agents.routes').then((m) => m.AGENT_ROUTES),
      },
    ],
  },

  { path: '**', redirectTo: 'dashboard' },
];
