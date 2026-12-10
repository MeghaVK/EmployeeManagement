
export interface NewProject{
    projectId:number
    projectName:string
    clientName:string
    startDate:string
    leadByEmpId:number
    contactPerson:string
    contactNo:string
    emailId:string

}
export interface IProject extends NewProject{
  
    employeeName:string

}

