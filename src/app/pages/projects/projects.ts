import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { IProject, NewProject } from '../../shared/models/project.model';
import { Project } from '../../shared/services/project';
import { AsyncPipe, DatePipe } from '@angular/common';
import { employee } from '../../shared/constants/employee';
import { Observable } from 'rxjs';
import { EmployeeService } from '../../shared/services/employee-service';
import { AlertType, Customalert } from '../../shared/directives/customalert';

@Component({
  selector: 'app-projects',
  imports: [ReactiveFormsModule, DatePipe, AsyncPipe,Customalert],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  projectForm!: FormGroup;
  projectList = signal<IProject[]>([]);
  isLoadingProjects = signal(true);
  hasProjectError = signal(false);
  projectSrvc = inject(Project);
  isFormVisible: boolean = false;
  empList$: Observable<employee[]> = new Observable<employee[]>();
  empSrvc = inject(EmployeeService)
  projectempList: any;
  currentSelectedProjectEmp: any[] = [];
   alertType: AlertType = 'info';
   successMsg:string=''
  constructor() {
    this.initializeForm();
    this.loadProjects();
    this.empList$ = this.empSrvc.getAllEmployee();

  }

  initializeForm() {
    this.projectForm = new FormGroup({
      projectId: new FormControl(0),
      projectName: new FormControl(''),
      clientName: new FormControl(''),
      leadByEmpId: new FormControl(0),
      contactPerson: new FormControl(''),
      contactNo: new FormControl(''),
      emailId: new FormControl(''),
      startDate: new FormControl('')

    })
  }

  loadProjects() {
    this.isLoadingProjects.set(true);
    this.hasProjectError.set(false);

    this.projectSrvc.getAllProjects().subscribe({
      next: (res: IProject[]) => {
        this.projectList.set(res ?? []);
        this.isLoadingProjects.set(false);
      },
      error: (error) => {
        console.error('Unable to load projects', error);
        this.hasProjectError.set(true);
        this.isLoadingProjects.set(false);
      }
    });
  }
  loadProjectEmployee() {
    this.projectSrvc.getAllProjectEmployees().subscribe({
      next: (res: any) => {
        this.projectempList = res
      }
    })
  }

  addProject() {
    this.resetProjectForm();
    this.isFormVisible = true;
  }

  editProject(project: IProject) {
    this.projectForm.patchValue(project);
    this.isFormVisible = true;
  }

  cancelProject() {
    this.resetProjectForm();
    this.isFormVisible = false;
  }

  saveProject() {
    debugger;
    const formValue = this.projectForm.getRawValue();
    console.log(formValue);
    // if (formValue.projectId > 0) {
    //   alert('Project updates are not available because no update endpoint is configured.');
    //   return;
    // }

    // const project: NewProject = {
    //   projectId: formValue.projectId ?? 0,
    //   projectName: formValue.projectName ?? '',
    //   clientName: formValue.clientName ?? '',
    //   startDate: formValue.startDate ?? '',
    //   leadByEmpId: formValue.leadByEmpId ?? 0,
    //   contactPerson: formValue.contactPerson ?? '',
    //   contactNo: formValue.contactNo ?? '',
    //   emailId: formValue.emailId ?? ''
    // };

    this.projectSrvc.createProject(formValue).subscribe({
      next: (res) => {
        debugger;
        console.log(res);
        
        this.alertType = 'success';
        this.successMsg = 'success'
            // this.successMessage = res.message;
        this.loadProjects();
        this.cancelProject();
      },
      error: (error) => {
          this.successMsg = 'error'
         this.alertType = 'error';
        console.error('Unable to create project', error);
        alert('Unable to save the project. Please try again.');
      }
    });
  }

  private resetProjectForm() {
    this.projectForm.reset({
      projectId: 0,
      projectName: '',
      clientName: '',
      leadByEmpId: 0,
      contactPerson: '',
      contactNo: '',
      emailId: '',
      startDate: ''
    });
  }

}
