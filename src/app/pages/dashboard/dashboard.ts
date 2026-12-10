import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MasterSrvc } from '../../shared/services/master-srvc';
import { IDashboard } from '../../shared/constants/employee.model';
import { IProject } from '../../shared/models/project.model';
import { employee } from '../../shared/constants/employee';

@Component({
  selector: 'app-dashboard',
  imports: [DatePipe, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  dashboardSrvc = inject(MasterSrvc);
  dashboardData = signal<IDashboard[]>([]);
  isLoading = signal(true);
  hasError = signal(false);

  ngOnInit() {
    this.loadDashboard();
  }

  loadDashboard() {
    this.isLoading.set(true);
    this.hasError.set(false);
    this.dashboardSrvc.getDashboardData().subscribe({
      next: (res: IDashboard[] | IDashboard) => {
        const data = Array.isArray(res) ? res : [res];
        this.dashboardData.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Unable to load dashboard data', err);
        this.hasError.set(true);
        this.isLoading.set(false);
      }
    });
  }

  get summary(): IDashboard | undefined {
    return this.dashboardData()[0];
  }

  get recentEmployees(): employee[] {
    return this.dashboardData().flatMap(item => item.recentEmployee ?? []).slice(0, 5);
  }

  get recentProjects(): IProject[] {
    return this.dashboardData().flatMap(item => item.recentProjects ?? []).slice(0, 5);
  }
}
