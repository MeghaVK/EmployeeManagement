import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { authReducer } from './store/auth/auth.reducer';
import { AuthEffects } from './store/auth/auth.effect';
import { provideEffects } from '@ngrx/effects';
import { AuthService } from './store/auth/auth.service';

export const appConfig: ApplicationConfig = {
  providers: [ provideRouter(routes),
    provideHttpClient()

  ]
};
