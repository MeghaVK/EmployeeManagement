import { Component,inject } from '@angular/core';
import { Router,RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { SIDEBAR_MENU } from '../../shared/constants/sidemenus';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet,RouterLink,RouterLinkActive],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
})
export class Layout {
  private router = inject(Router);
  sidebarMenu = SIDEBAR_MENU;
  loggedInUser:any;
isSidebarCollapsed = false;
isSidebarOpen = false;
  ngOnInit():void{
    this.loggedInUser=JSON.parse(localStorage.getItem('emp_user') || '{}');
    console.log('Logged in user:', this.loggedInUser);
  }

 toggleDesktopSidebar(): void {
  this.isSidebarCollapsed = !this.isSidebarCollapsed;
}

toggleMobileSidebar(): void {
  this.isSidebarOpen = !this.isSidebarOpen;
}

closeSidebar(): void {
  this.isSidebarOpen = false;
}

  logout(){
    localStorage.removeItem('emp_user');
    this.router.navigateByUrl('/login');
  }

}
