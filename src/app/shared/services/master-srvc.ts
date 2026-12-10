import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { IApiResponsemodel, IDashboard } from '../constants/employee.model';
import { Observable } from 'rxjs';
import { GlobalConstant } from '../../core/globalConstant/Global.constant';

@Injectable({
  providedIn: 'root',
})
export class MasterSrvc {
  private http = inject(HttpClient);

  getAllParentDept(): Observable <IApiResponsemodel>{
    return this.http.get<IApiResponsemodel>(environment.API_URL+ "/GetParentDepartment");
  }
  getAllChildDeptByParentId(id:number): Observable<IApiResponsemodel>{
    return this.http.get<IApiResponsemodel>(environment.API_URL+"/GetChildDepartmentByParentId?deptId="+id);
  }
  getDashboardData():Observable<IDashboard[]>{
    return this.http.get<IDashboard[]>(environment.API_URL+"/"+GlobalConstant.API_METHOD.GET_DASHBOARD_DATA);
  }
}
