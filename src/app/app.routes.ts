import { Routes } from '@angular/router';
import { TaskflowDashboard } from './taskflow-dashboard/taskflow-dashboard';
import { TaskDetail } from './task-detail/task-detail';
import { TaskflowErrorPage } from './taskflow-error-page/taskflow-error-page';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: TaskflowDashboard, title: 'Dashboard' },
  {
    path: 'tasks',
    title: 'Tasks',
    loadComponent: () => import('./tasks-list/tasks-list').then((m) => m.TasksList),
  },
  { path: 'task/:id', component: TaskDetail, title: 'Task Detail' },
  { path: 'error', component: TaskflowErrorPage, title: 'ErrorPage' },
  { path: '**', component: TaskflowErrorPage }, // fallback (keep last)
];
