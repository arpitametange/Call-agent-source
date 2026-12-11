import { Routes } from '@angular/router';

export const AGENT_ROUTES: Routes = [
  {
    path: '',
    title: 'AI Agents · Call Agent',
    loadComponent: () => import('./agent-list/agent-list').then((m) => m.AgentList),
  },
  {
    path: 'create',
    title: 'Create Agent · Call Agent',
    data: { header: 'Create Agent' },
    loadComponent: () => import('./create/create-agent').then((m) => m.CreateAgent),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'basic' },
      {
        path: 'basic',
        loadComponent: () => import('./create/steps/basic-setup').then((m) => m.BasicSetupStep),
      },
      {
        path: 'behavior',
        loadComponent: () =>
          import('./create/steps/define-behavior').then((m) => m.DefineBehaviorStep),
      },
      {
        path: 'voice',
        loadComponent: () => import('./create/steps/voice-setup').then((m) => m.VoiceSetupStep),
      },
      {
        path: 'knowledge',
        loadComponent: () =>
          import('./create/steps/knowledge-base').then((m) => m.KnowledgeBaseStep),
      },
      {
        path: 'callflow',
        loadComponent: () => import('./create/steps/callflow').then((m) => m.CallflowStep),
      },
      {
        path: 'test',
        loadComponent: () => import('./create/steps/test-deploy').then((m) => m.TestDeployStep),
      },
    ],
  },
  { path: 'new', redirectTo: 'create' },
  {
    path: ':id',
    title: 'Agent Details · Call Agent',
    data: { header: 'Agent Details' },
    loadComponent: () => import('./agent-detail/agent-detail').then((m) => m.AgentDetail),
  },
];
