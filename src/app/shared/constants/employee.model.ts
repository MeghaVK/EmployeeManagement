import { IProject } from "../models/project.model"
import { employee } from "./employee"

export class employeeform{
    'employeeId':0
    'employeeName':string
    'emailId':string
    'contactNo':number
    'deptId':string
    'gender':string
    'role':string
    'password':string
}

export interface IApiResponsemodel{
    message:string
    result:boolean
    data:any
}
export interface IParentDept{
    "departmentId":number
    "departmentName":string
    "departmentLogo":string
}
export interface IChildDept{
    "childDeptId":number
    "parentDeptId":number
    "departmentName":string
}
export interface IDashboard extends employee {
    totalEmployee:number
    totalProject:number
    recentEmployee:employee[]
    recentProjects:IProject[]
}