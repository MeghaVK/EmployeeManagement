import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { FormGroup, FormsModule } from '@angular/forms';
import { employeeform, IApiResponsemodel, IChildDept, IParentDept } from '../../shared/constants/employee.model';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../../shared/services/employee-service';
import { MasterSrvc } from '../../shared/services/master-srvc';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-employee-form',
  imports: [CommonModule,FormsModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.scss',
  standalone:true
})
export class EmployeeForm implements OnInit {
  employeeObj:employeeform = new employeeform();
  empService = inject(EmployeeService);
  masterService = inject(MasterSrvc);
  activatedroute = inject(ActivatedRoute)
  parentDeptList:WritableSignal<IParentDept[]>=signal([]);
  childDeptList:WritableSignal<IChildDept[]>=signal([])
  currentEmpId:number=0
  ngOnInit(){
    this.getParentDept();
    this.activatedroute.params.subscribe({
      next:(res:any)=>{
        console.log(res.id)
        this.currentEmpId=Number(res.id);
        if(this.currentEmpId>0){
          this.getEmployeeDetails(this.currentEmpId);
          
        }
        else{
                this.currentEmpId = 0;
        }
        
      }
    })
  }

  getEmployeeDetails(eid:number){
    this.empService.getemployeebyid(eid).subscribe({
      next:(res:employeeform)=>{
        console.log(res)
        this.employeeObj=res
      }
    })
  }
  getParentDept(){
    this.masterService.getAllParentDept().subscribe({
      next:(res:IApiResponsemodel)=>{
        console.log(res);
        this.parentDeptList.set(res.data)
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }
  onChangeParent(event:any){
    const id = event.target.value;
    this.masterService.getAllChildDeptByParentId(id).subscribe({
      next:(res:IApiResponsemodel)=>{
        this.childDeptList.set(res.data)
      }
    })

  }
  onSubmit(){
    console.log(this.employeeObj);
    this.employeeObj.employeeId=0;
    this.empService.onCreateEmployee(this.employeeObj)
    .subscribe({
      next:(res)=>{
        alert('employee created successfully')
      },
      error:(err)=>{
        console.log(err)
      }
    })

  }
  updateEmp(id:number){

  }

}
