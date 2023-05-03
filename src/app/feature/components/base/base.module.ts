import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { FlexLayoutModule } from '@angular/flex-layout';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';

import { MatTooltipModule } from '@angular/material/tooltip';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatListModule } from '@angular/material/list';

import { BaseRoutingModule } from './base-routing.module';

import { HeaderComponent } from '@shared/components/header/header.component';
import { BaseComponent } from './base.component';
import { ToggleThemeComponent } from '@shared/components/toggle-theme/toggle-theme.component';
import { ProfileComponent } from '@shared/components/profile/profile.component';
import { AppSidebarComponent } from '@shared/components/sidebar/sidebar.component';
import { MenuItems } from '@shared/components/menu-items/menu-items';
import { MenuListItemComponent } from '@shared/components/sidebar/menu-list-item/menu-list-item.component';
import { NavService } from '@shared/components/sidebar/menu-list-item/nav.service';

@NgModule({
  declarations: [
    BaseComponent,
    HeaderComponent,
    ToggleThemeComponent,
    ProfileComponent,
    AppSidebarComponent,
    MenuListItemComponent,
  ],
  imports: [
    MatTooltipModule,
    MatIconModule,
    FlexLayoutModule,
    MatButtonModule,
    RouterModule,
    MatSidenavModule,
    BaseRoutingModule,
    MatToolbarModule,
    MatListModule,
    CommonModule,
    MatMenuModule,
  ],
  exports: [BaseComponent],
  providers: [MenuItems, NavService],
})
export class BaseModule {}
