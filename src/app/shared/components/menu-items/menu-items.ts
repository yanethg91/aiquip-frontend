// @Autor:Gianni Martinez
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
          displayName: 'Personas y cargos',
          iconName: '',
          route: 'nomenclators/people',
        },
        {
          displayName: 'Equipos',
          iconName: '',
          route: 'nomenclators/equips',
          children: [
            {
              displayName: 'Tipos de motor',
              iconName: '',
              route: 'nomenclators/equips/types-motor',
            },
            {
              displayName: 'Situaciones actuales',
              iconName: '',
              route: 'nomenclators/equips/act-sit',
            },
            {
              displayName: 'Estados técnicos',
              iconName: '',
              route: 'nomenclators/equips/tech-states',
            },
            {
              displayName: 'Grupos de equipos',
              iconName: '',
              route: 'nomenclators/equips/eq-groups',
            },
            {
              displayName: 'Clasificadores de equipos',
              iconName: '',
              route: 'nomenclators/equips/clas-eq',
            },
          ],
        },
      ],
    },
    {
      displayName: 'Equipos',
      iconName: 'grid_view',
      route: 'equipsGeneral',
      children: [
        {
          displayName: 'Inventario de equipos',
          iconName: '',
          route: 'equipsGeneral/inv-eq',
        },
      ],
    },
  ];

  getMenuitem(): INavItem[] {
    return this._menuItem;
  }
}
