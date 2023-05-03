import { Component, HostBinding, Input, OnInit } from '@angular/core';
import { INavItem } from './nav-item';
import { IsActiveMatchOptions, Router } from '@angular/router';
import { NavService } from './nav.service';
import { MatSidenav } from '@angular/material/sidenav';
import { ROTATE_ANIMATION } from '@shared/animations/rotacion.animation';

@Component({
  selector: 'ai-menu-list-item',
  templateUrl: './menu-list-item.component.html',
  styleUrls: ['./menu-list-item.component.scss'],
  animations: [ROTATE_ANIMATION],
})
export class MenuListItemComponent implements OnInit {
  @HostBinding('attr.aria-expanded') ariaExpanded = false;
  @Input() item: INavItem = { displayName: '', iconName: '' };
  @Input() depth = 0;
  expanded = false;
  matchOptions: IsActiveMatchOptions;

  constructor(
    public navService: NavService,
    public router: Router,
    private matSidenav: MatSidenav
  ) {
    this.ariaExpanded = this.expanded;
    this.matchOptions = {
      paths: 'subset',
      queryParams: 'ignored',
      fragment: 'ignored',
      matrixParams: 'ignored',
    };
  }

  ngOnInit(): void {
    this.navService.currentUrl.subscribe((url: string) => {
      if (this.item.route && url) {
        this.expanded = url.startsWith(`/${this.item.route}/`);
        this.ariaExpanded = this.expanded;
      }
    });
  }

  onItemSelected(item: INavItem): void {
    if (!item.children || !item.children.length) {
      this.router.navigate([item.route]).then(null, null);
      this.close();
    }
    if (item.children && item.children.length) {
      this.expanded = !this.expanded;
    }
  }

  close(): void {
    if (this.matSidenav.mode === 'over') {
      void this.matSidenav.close().then();
    }
  }
}
