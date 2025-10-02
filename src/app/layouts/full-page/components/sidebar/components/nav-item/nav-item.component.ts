import { NgClass } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-nav-item',
  imports: [RouterModule, NgClass],
  templateUrl: './nav-item.component.html',
})
export class NavItemComponent {
  private router = inject(Router);
  navItem = input.required<any>();

  isActiveRoute(route: string): boolean {
    return this.router.url.includes(route);
  }
}
