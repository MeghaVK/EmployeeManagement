import {createReducer, on} from '@ngrx/store';
import { login } from './auth.store';
import { initialAuthState } from './auth.model';

export const authReducer = createReducer(
    initialAuthState,
    on(login, (state)=>({
        ...state
    })),
)