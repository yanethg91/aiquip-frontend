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
              displayName: 'Tipos de maquinaria',
              iconName: '',
              route: 'equipsGeneral/equips/machinery-type',
            },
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
              displayName: 'Tipos de equipos',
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
              displayName: 'Clasificadores de equipos',
              iconName: '',
              route: 'nomenclators/equips/clas-eq',
            },
          ],
        },
        {
          displayName: 'Bajas',
          children: [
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
        {
          displayName: 'Explotación',
          children: [
            {
              displayName: 'Operaciones',
              route: 'exploitation/ops',
            },
            {
              displayName: 'Tipos de combustibles',
              route: 'exploitation/types_fuel',
            },
            {
              displayName: 'Normas de Equipos',
              // route: 'exploitation/equipment_standards',
              route: '',
            },
            {
              displayName: 'Conceptos del Modelo 126254',
              route: 'exploitation/model_126254',
            },
          ],
        },
      ],
    },
    {
      displayName: 'Inventario',
      iconName: 'grid_view',
      children: [
        {
          displayName: 'Inventario de equipos',
          route: 'inv-eq',
        },
        {
          displayName: 'Solicitudes de baja',
          route: '',
        },
        {
          displayName: 'Reportes',
          children: [
            {
              displayName: 'Reportes de inventario',
              route: 'reports/inv-reports',
            },
            {
              displayName: 'Tabla 406',
              route: 'reports/report406',
            },
            {
              displayName: 'Tabla 411',
              route: 'reports/report411',
            },
            {
              displayName: 'Tabla 415',
              route: 'reports/report415',
            },
            {
              displayName: 'Equipos con No. Inventario repetido',
              route: 'reports/reportRepeatedInventoryNumber',
            },
            {
              displayName: 'Equipos por entidad y marca',
              route: 'reports/reportEntityAndBrand',
            },
            {
              displayName: 'Equipos sin No. Serie',
              route: 'reports/report-equipment-without-serial-number',
            },
            {
              displayName: 'Equipos sin matrícula',
              route: 'reports/report-unregistered-equipment',
            },
            {
              displayName: 'Equipos con matrícula repetida',
              route: 'reports/report110',
            },
            {
              displayName: 'Listado de depreciación de equipos',
              route: 'reports/report-depreciation',
            },
            // {
            //   displayName: 'Equipos por tipo de maquinaria',
            //   route: 'reports/report-equipments-by-engine-type',
            // },
            // {
            //   displayName: 'Equipos con motor sin núm. de serie',
            //   route:
            //     'reports/report-equipments-with-engine-without-serial-number',
            // },
            {
              displayName: 'Solicitud de bajas y traslados atrasados',
              route: 'reports/report-unsuscribe-request',
            },
            {
              displayName: 'Reportes por campos filtrados',
              route: 'reports/report-filtered-fields',
            },
          ],
        },
      ],
    },
  ];

  getMenuitem(): INavItem[] {
    return this._menuItem;
  }
}
