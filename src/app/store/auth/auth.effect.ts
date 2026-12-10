import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { AuthService } from "./auth.service";
import { catchError, exhaustMap, map, of } from "rxjs";
import * as AuthActions from './auth.store';

@Injectable()
export class AuthEffects{
    private $action = inject(Actions);
    private authService = inject(AuthService);

    login$ = createEffect(()=>
    this.$action.pipe(
        ofType(AuthActions.login),
        exhaustMap(({username,password})=>
            this.authService.login({username,password}).pipe(
                map((response:any)=>{
                    if (response.result) {
              return AuthActions.loginSuccess({
                user: response.data.user,
                token: response.data.token
              });
            }

            return AuthActions.loginFailure({
              error: response.message
            });
          }),
          catchError((error)=>

            
          of(AuthActions.loginFailure({
            error: error.message || 'An unknown error occurred'
          }))
                
            )
        )
)
    ))
}
