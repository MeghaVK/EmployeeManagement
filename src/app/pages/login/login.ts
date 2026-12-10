import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../environments/environment';
import { Router } from '@angular/router';
import { AlertType, Customalert } from  '../../shared/directives/customalert';
import * as  AuthActions from '../../store/auth/auth.store'

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule, Customalert],
  templateUrl: './login.html',
  styleUrl: './login.scss',

})
export class Login {
  http = inject(HttpClient);
  router = inject(Router);
  cdr = inject(ChangeDetectorRef);

  loginObj = {
    userName: '',
    password: ''
  }
  successMessage = '';
  errorMessage = '';
  isSuccess: boolean = false;

  alertType: AlertType = 'info';
  onLogin() {
    //  debugger;
    this.successMessage = '';
    this.errorMessage = '';
    this.http.post(environment.API_URL + '/login', this.loginObj)
      .subscribe({
        next: (res: any) => {
          this.cdr.detectChanges();
          console.log(res)
          if (res.result === true) {

            this.alertType = 'success';
            this.successMessage = res.message;
            this.router.navigateByUrl('/admin/dashboard');
            localStorage.setItem('emp_user', JSON.stringify(res.data));
            this.cdr.markForCheck();
          } else {

            this.alertType = 'error';
            this.errorMessage = res.message;
            this.cdr.markForCheck();
          }

          console.log('Alert type:', this.alertType);
          console.log('Error message:', this.errorMessage);
        },
        error: (err: any) => {
          console.log(err);
          this.isSuccess = false;
          this.errorMessage = err.error?.message || 'Invalid email or password. Please try again.';
        }

      })
  }
}
