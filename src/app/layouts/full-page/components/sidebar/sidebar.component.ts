import { Component, computed, inject } from '@angular/core';
import { NgClass } from '@angular/common';

import { SidebarTogglerService } from '../../../../shared/services/sidebar-toggler.service';

import { NavItemComponent } from './components/nav-item/nav-item.component';
import { BrandingComponent } from './components/branding/branding.component';
import {
  HOME_PAGE_UI_ROUTES,
  MAIN_APP_UI_ROUTES,
  MY_FILES_UI_ROUTES,
} from '../../../../shared/constants/ui-routes';

@Component({
  selector: 'app-sidebar',
  imports: [NavItemComponent, BrandingComponent, NgClass],
  templateUrl: './sidebar.component.html',
})
export class SidebarComponent {
  private sidebarService = inject(SidebarTogglerService);
  showSidebar = computed(() => this.sidebarService.sidebarToggler());

  navList = [
    // {
    //   heading: 'Home',
    //   icon: 'fa-solid fa-house',
    //   routeUrl: `/${MAIN_APP_UI_ROUTES.MAIN}/${HOME_PAGE_UI_ROUTES.MAIN}`,
    //   pages: [],
    // },
    {
      heading: 'Dashboard',
      icon: 'fa-solid fa-square-poll-vertical',
      routeUrl: `/${MAIN_APP_UI_ROUTES.MAIN}/${HOME_PAGE_UI_ROUTES.MAIN}`,
      pages: [],
    },
    // {
    //   heading: 'Shared With Me',
    //   icon: 'fa-solid fa-users',
    //   routeUrl: `/${MAIN_APP_UI_ROUTES.MAIN}/${DRIVER_SIDE_UI_ROUTES.MAIN_DRIVERS}`,
    //   pages: [],
    // },
  ];
}
