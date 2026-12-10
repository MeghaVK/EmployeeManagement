export interface Authuser{
    employeeId:0;
    employeeName:String;
    emailId:string;
    role:string;
    contactNo?:number;
    gender?:string;


}
export interface AuthState{
    user:Authuser | null;
    token:string|null;
    isAuthenticated:boolean;
    loading:boolean;
    error:string | null;

}

export const initialAuthState:AuthState={
    user:null,
    token:null,
    isAuthenticated:false,
    loading:false,
    error:null

}