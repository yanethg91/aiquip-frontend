import { Injectable } from '@angular/core';
import { INavItem } from '../sidebar/menu-list-item/nav-item';

@Injectable()
export class MenuItems {
  private _menuItem: INavItem[] = [
    {
      displayName: 'Mantenimiento',
      iconName: 'build',
      children: [
        {
          displayName: 'Plan RG y avisos (MTP-10)',
          route: 'mnt/mtp10',
        },
      ],
    },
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
              displayName: 'Kilometraje diario',
              route: 'exp/km-record',
            },
            {
              displayName: 'Órdenes C-32A',
              route: 'exp/work-order-c32a',
            },
            {
              displayName: 'Hoja de Ruta (transporte)',
              route: 'exp/hoja-ruta',
            },
            {
              displayName: 'Tipos de combustibles',
              route: 'exploitation/types_fuel',
            },
            {
              displayName: 'Normas de Equipos',
              // route: 'exploitation/equipment_standards',
              route: 'exploitation/equipment_standards',
            },
            {
              displayName: 'Conceptos del Modelo 126254',
              route: 'exploitation/model_126254',
            },
            // {
            //   displayName: 'Índice Consumo de Aceites',
            //   route: 'exploitation/oil-consumption',
            // },
            {
              displayName: 'Índice Consumo',
              route: 'exploitation/consumption-index',
            },

          ],
        },
        {
          displayName: 'Flujos de trabajo',
          children: [
            {
              displayName: 'Estados de flujos de trabajo',
              iconName: '',
              route: 'nomenclators/workflow-status',
            },
            {
              displayName: 'Configurar Flujo de Trabajo',
              iconName: '',
              route: 'nomenclators/workflow-status-transition',
            },
          ],
        },
        {
          displayName: 'Tarifa Horaria',
          children: [
            {
              displayName: 'Escalas Salariales',
              iconName: '',
              route: 'exploitation/tarifa-horaria/salary-scale',
            },
            {
              displayName: 'Grupos Salariales',
              iconName: '',
              route: 'exploitation/tarifa-horaria/salary-group',
            },
            {
              displayName: 'Tasas de Seguro',
              iconName: '',
              route: 'exploitation/tarifa-horaria/insurance-rate',
            },
            {
              displayName: 'Tipos de Impuesto',
              iconName: '',
              route: 'exploitation/tarifa-horaria/tax-type',
            },
            {
              displayName: 'Coeficientes de Mantenimiento',
              iconName: '',
              route: 'exploitation/tarifa-horaria/repair-coeff',
            },
            {
              displayName: 'Parámetros de Precio',
              iconName: '',
              route: 'exploitation/tarifa-horaria/price-parameter',
            },
            {
              displayName: 'Regla de Costo de Capital',
              iconName: '',
              route: 'exploitation/tarifa-horaria/capital-cost-rule/list',
            },
            {
              displayName: 'Regla de Depreciación',
              iconName: '',
              route: 'exploitation/tarifa-horaria/depreciation-rule/list',
            },
            {
              displayName: 'Regla de Combustible',
              iconName: '',
              route: 'exploitation/tarifa-horaria/fuel-cost-rule/list',
            },
            {
              displayName: 'Regla de Aceite',
              iconName: '',
              route: 'exploitation/tarifa-horaria/oil-cost-rule/list',
            },
            {
              displayName: 'Regla de Grasa',
              iconName: '',
              route: 'exploitation/tarifa-horaria/grease-cost-rule/list',
            },
            {
              displayName: 'Regla de Mano de Obra',
              iconName: '',
              route: 'exploitation/tarifa-horaria/labor-cost-rule/list',
            },
            {
              displayName: 'Regla de Carga Social',
              iconName: '',
              route: 'exploitation/tarifa-horaria/social-charge-rule/list',
            },
            {
              displayName: 'Regla de Reparación',
              iconName: '',
              route: 'exploitation/tarifa-horaria/repair-rule/list',
            },
            {
              displayName: 'Regla de Impuestos',
              iconName: '',
              route: 'exploitation/tarifa-horaria/tax-rule/list',
            },
            {
              displayName: 'Regla de Utilidad',
              iconName: '',
              route: 'exploitation/tarifa-horaria/profit-rule/list',
            },
            {
              displayName: 'Perfil Tarifa Horaria por Equipo',
              iconName: '',
              route: 'exploitation/tarifa-horaria/equipment-hourly-cost-profile',
            },
            {
              displayName: 'Coeficientes',
              iconName: '',
              route: '/coefficients',
            },
            {
              displayName: 'Tipos de Aceite',
              iconName: '',
              route: '/oil-types',
            },
            {
              displayName: 'Tipos de Grasa',
              iconName: '',
              route: '/grease-types',
            },
            {
              displayName: 'Grasa',
              iconName: '',
              route: '/greases',
            },
            {
              displayName: 'Aceites',
              iconName: '',
              route: '/oils',
            },
            {
              displayName: 'Combustibles',
              iconName: '',
              route: '/fuels',
            },
            {
              displayName: 'Insumos',
              iconName: '',
              route: '/insumos',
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
          displayName: 'Vinculación GPS de equipos',
          route: 'inv-gps-link',
        },
        {
          displayName: 'Solicitudes de baja',
          route: '',
          children: [
            {
              displayName: 'Solicitudes de bajas por traslado',
              route:
                'requests-for-downgrades/requests-for-transfers-downgrades',
            },
            {
              displayName: 'Solicitudes de bajas técnicas',
              route:
                'requests-for-downgrades/requests-for-technical-downgrades',
            },
            {
              displayName: 'Solicitudes de bajas aprobadas',
              route:
                'requests-for-downgrades/approved-requests-tech-trans-downgrades',
            },
          ],
        },
        {
          displayName: 'Reportes',
          children: [
            {
              displayName: 'Reportes por campos filtrados',
              route: 'reports/report-filtered-fields',
            },
            {
              displayName: 'Reportes de inventario',
              route: 'reports/inv-reports',
            },
            {
              displayName: 'Estadística de talleres SIE-C',
              route: 'reports/sie-c-workshops',
            },
            {
              displayName: 'Consumo por marca-modelo y conversión',
              route: 'reports/reports-extra/consumo-combustible',
            },
            {
              displayName: 'Repuestos y talleres (demanda/MTP-8/OT)',
              route: 'reports/reports-extra/repuestos-talleres',
            },
            {
              displayName: 'Explotación consolidada y alertas',
              route: 'reports/reports-extra/explotacion-consolidada',
            },
            {
              displayName: 'Consolidado jerárquico y formularios 126',
              route: 'reports/reports-extra/consolidados-126',
            },
            {
              displayName: 'Histórico de cambios de equipos',
              route: 'reports/reports-extra/historico-cambios',
            },
            {
              displayName: 'Trabajos mecanizados',
              route: 'bal/mechanization',
            },
            {
              displayName: 'Indicadores del balance',
              route: 'bal/balance-indicators',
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
