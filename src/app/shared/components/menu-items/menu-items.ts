// @Autor:Gianni Martinez
import { Injectable } from '@angular/core';
import { INavItem } from '../sidebar/menu-list-item/nav-item';

@Injectable()
export class MenuItems {
  private _menuItem: INavItem[] = [
    {
      displayName: 'Nomencladores',
      iconName: 'grid_view',
      children: [
        {
          displayName: 'Personas y cargos',
          iconName: '',
          route: 'nomenclators/people',
        },
        {
          displayName: 'Equipos',
          iconName: '',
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
            {
              displayName: 'Tipos de equipo',
              iconName: '',
              route: 'equipsGeneral/equips/equip-types',
            },
            {
              displayName: 'Marcas',
              iconName: '',
              route: 'equipsGeneral/equips/brands',
            },
            {
              displayName: 'Modelos',
              iconName: '',
              route: 'equipsGeneral/equips/models',
            },
            {
              displayName: 'Tipos de maquinaria',
              iconName: '',
              route: 'equipsGeneral/equips/machinery-type',
            },
            {
              displayName: 'Componentes de baja',
              iconName: '',
              route: 'equipsGeneral/equips/low-components',
            },
            {
              displayName: 'Estado de componentes',
              iconName: '',
              route: 'equipsGeneral/equips/state-low-components',
            },
          ],
        },
      ],
    },
    {
      displayName: 'Equipos',
      iconName: 'grid_view',
    },
    {
      displayName: 'Inventario de equipos',
      iconName: 'grid_view',
      route: 'inv-eq',
    },
    {
      displayName: 'Reportes',
      iconName: 'grid_view',
      route: 'reports',
      children: [
        {
          displayName: 'Tabla 415',
          route: 'reports/table145',
        },
      ],
    },
  ];

  getMenuitem(): INavItem[] {
    return this._menuItem;
  }
}
