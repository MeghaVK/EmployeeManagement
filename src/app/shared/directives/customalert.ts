import { Directive, HostBinding, Input } from '@angular/core';

export type AlertType = 'success' | 'info' | 'warning' | 'error';

@Directive({
  selector: '[appCustomalert]',
  standalone: true
})
export class Customalert {

  @Input() appCustomalert: AlertType = 'info';

  @HostBinding('class.alert')
  alertClass = true;

  @HostBinding('class.alert-success')
  get success() {
    return this.appCustomalert === 'success';
  }

  @HostBinding('class.alert-danger')
  get error() {
    return this.appCustomalert === 'error';
  }

  @HostBinding('class.alert-warning')
  get warning() {
    return this.appCustomalert === 'warning';
  }

  @HostBinding('class.alert-info')
  get info() {
    return this.appCustomalert === 'info';
  }

  @HostBinding('attr.role')
  role = 'alert';
}