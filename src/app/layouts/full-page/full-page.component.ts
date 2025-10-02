import { Component, effect, inject, OnInit } from '@angular/core';
import {
  ActivatedRoute,
  NavigationCancel,
  NavigationEnd,
  NavigationError,
  NavigationStart,
  Router,
  RouterModule,
} from '@angular/router';

import { SidebarTogglerService } from '../../shared/services/sidebar-toggler.service';

import { ToolbarComponent } from './components/toolbar/toolbar.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';

import { setItem } from '../../shared/utils/persistent-storage.utils';
import { ROOT_FOLDER } from '../../shared/constants/app.constants';

@Component({
  selector: 'app-full-page',
  imports: [ToolbarComponent, SidebarComponent, RouterModule],
  templateUrl: './full-page.component.html',
})
export class FullPageComponent implements OnInit {
  private sidebarTogglerService = inject(SidebarTogglerService);
  private activatedRoute = inject(ActivatedRoute);
  private router = inject(Router);

  showSidebar!: boolean;
  isLoading!: boolean;

  constructor() {
    effect(() => {
      this.showSidebar = this.sidebarTogglerService.sidebarToggler();
    });
  }

  ngOnInit(): void {
    const resolvedData = this.activatedRoute.snapshot.data['rootContent'];

    if (resolvedData) {
      const { uuid } = resolvedData;
      setItem(ROOT_FOLDER, uuid);
    }
  }
}
