import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { environment } from "../../../environments/environment";

@Injectable()
export class AuthService{
http = inject(HttpClient);

login(credentials:
    {
        username:string;
        password:string;
    }){
        return this.http.post(environment.API_URL+'/login',credentials);
    }
}
