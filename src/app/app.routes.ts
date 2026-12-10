import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Layout } from './pages/layout/layout';
import { Dashboard } from './pages/dashboard/dashboard';
import { EmployeeList } from './pages/employee-list/employee-list';
import { Projects } from './pages/projects/projects';
import { EmployeeForm } from './pages/employee-form/employee-form';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  {
    path: 'admin',
    component: Layout,
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'employee', component: EmployeeList },
      { path: 'projects', component: Projects },
      { path: 'employee-form', component: EmployeeForm },
      { path: 'employee-form/:id', component: EmployeeForm }
    ]
  }
]
   