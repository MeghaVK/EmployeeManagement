import { HttpClient } from '@angular/common/http';
import { Injectable,inject } from '@angular/core';
import { employeeform } from '../constants/employee.model';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { employee, employeeColumn } from '../constants/employee';
import { GlobalConstant } from '../../core/globalConstant/Global.constant';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private http = inject(HttpClient);


  getAllEmployee():Observable<employee[]>{
    return this.http.get<employee[]>(environment.API_URL+"/"+ GlobalConstant.API_METHOD.GET_ALL_EMPLOYEE)
  }
  onCreateEmployee(obj:employeeform):Observable<employeeform>{
    return this.http.post<employeeform>(environment.API_URL+ "/"+GlobalConstant.API_METHOD.CREATE_EMPLOYEE,obj)
  }
  getemployeebyid(id:number):Observable<employee>{
    return this.http.get<employee>(environment.API_URL+"/" +GlobalConstant.API_METHOD.GET_EMPLOYEE_BY_ID+"/"+id)
  }
   onUpdateEmployee(obj:employeeform):Observable<employeeform>{
    return this.http.post<employeeform>(environment.API_URL+ "/"+GlobalConstant.API_METHOD.UPDATE_EMPLOYEE+"/"+obj.employeeId,obj)
  }
  
}
