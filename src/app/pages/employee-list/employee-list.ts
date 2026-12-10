import { Component, inject, signal } from '@angular/core';
import { EmployeeService } from '../../shared/services/employee-service';
import { employee } from '../../shared/constants/employee';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-employee-list',
  imports: [RouterLink],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.scss',
})
export class EmployeeList {
  private empservice = inject(EmployeeService);
  router = inject(Router)
  empList = signal<employee[]>([]);
  isLoading = signal(true);
  hasError = signal(false);

  ngOnInit(){
    this.loadEmployees();
  }

  loadEmployees() {
    this.isLoading.set(true);
    this.hasError.set(false);

    this.empservice.getAllEmployee().subscribe({
      next: (res) => {
        this.empList.set(res ?? []);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Unable to load employees', err);
        this.hasError.set(true);
        this.isLoading.set(false);
      }
    });
  }
  onEdit(emp:any){
    this.router.navigateByUrl('/admin/employee-form/'+emp.employeeId)

  }
  onDelete(emp:any){
    
  }

}
