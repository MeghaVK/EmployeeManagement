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
  isSidebarOpen = true;
  sidebarMenu = SIDEBAR_MENU;

  toggleSidebar(){
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  closeSidebar(){

  }

}
