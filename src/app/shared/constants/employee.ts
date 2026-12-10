export interface employeeColumn{
    key : keyof employee;
    label:string;
    type?:'text' | 'email' | 'status' | 'date'
}
export interface employee{
    employeeId:0;
    employeeName:string;
    emailId:string;
    contactNo:number;
    deptId:string;
    gender:string;
    password:string
    role:string;
}



export const employeeColumns:employeeColumn[]=[
    {key:'employeeId',label:'Employee ID'},
    {key:'employeeName', label:'Employee Name'},
    {key:'emailId',label:'Email', type:'email'},
    {key:'deptId',label:'Department'},
    {key:'gender',label:'Gender'},
    {key:'role',label:'Role'},

]