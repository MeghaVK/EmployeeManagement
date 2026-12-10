import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { GlobalConstant } from '../../core/globalConstant/Global.constant';
import { IProject, NewProject } from '../models/project.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Project {
  private http = inject(HttpClient);

  getAllProjects():Observable<IProject[]>{
    return this.http.get<IProject[]>(environment.API_URL+"/"+ GlobalConstant.API_METHOD.GET_ALL_PROJECTS);
  }
  createProject(obj:NewProject):Observable<NewProject>{
    return this.http.post<NewProject>(environment.API_URL+"/"+ GlobalConstant.API_METHOD.CREAT_PROJECT,obj)
  }
  getAllProjectEmployees(){
    return this.http.get(environment.API_URL+"/"+GlobalConstant.API_METHOD.GET_ALL_PROJECT_EMPLOYEE)
  }
  
}
