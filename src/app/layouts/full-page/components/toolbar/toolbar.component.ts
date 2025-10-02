import { Component, inject, input } from '@angular/core';
import { SidebarTogglerService } from '../../../../shared/services/sidebar-toggler.service';
import { ButtonComponent } from '../../../../ui-components/components/button/button.component';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { ProfileDropdownComponent } from './components/profile-dropdown/profile-dropdown.component';
import { Router } from '@angular/router';
import { AUTHENTICATION_UI_ROUTES } from '../../../../shared/constants/ui-routes';

@Component({
  selector: 'app-toolbar',
  imports: [ButtonComponent, NgbDropdownModule, ProfileDropdownComponent],
  templateUrl: './toolbar.component.html',
})
export class ToolbarComponent {
  classList = input<string>('');
  private router = inject(Router);

  private sidebarTogglerService = inject(SidebarTogglerService);
  toggleSidebar() {
    this.sidebarTogglerService.updateSidebarToggler();
  }

  userSettings() {
    this.sidebarTogglerService.updateSidebarToggler();
  }

  onSubmit() {
    this.router.navigate([
      `${AUTHENTICATION_UI_ROUTES.MAIN}/${AUTHENTICATION_UI_ROUTES.SIGN_IN}`,
    ]);
  }
}
