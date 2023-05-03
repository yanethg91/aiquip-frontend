import { Injectable } from '@angular/core';
import { INavItem } from '../sidebar/menu-list-item/nav-item';

@Injectable()
export class MenuItems {
  private _menuItem: INavItem[] = [
    {
      displayName: 'Nomencladores',
      iconName: 'grid_view',
      route: 'nomenclators',
      children: [
        {
          displayName: 'Tipos de documentos',
          iconName: '',
          route: 'nomenclators/document-type',
        },
      ],
    },
  ];

  getMenuitem(): INavItem[] {
    return this._menuItem;
  }
}
