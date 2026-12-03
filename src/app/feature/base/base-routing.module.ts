import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BaseComponent } from './base.component';
import * as path from 'path';

const routes: Routes = [
  {
    path: '',
    component: BaseComponent,
    children: [
      {
        path: 'inv-eq',
        loadChildren: () =>
          import(
            '../components/inventary-equipment/inventary-equipment.module'
          ).then((m) => m.InventaryEquipmentModule),
      },
      {
        path: 'nomenclators',
        children: [
          {
            path: 'people',
            loadChildren: () =>
              import('../components/people/people.module').then(
                (m) => m.PeopleModule,
              ),
          },
          {
            path: 'workflow-status',
            loadChildren: () =>
              import(
                '../components/workflow-status/workflow-status.module'
              ).then((m) => m.WorkflowStatusModule),
          },
          {
            path: 'workflow-status-transition',
            loadChildren: () =>
              import(
                '../components/workflow-status-transition/workflow-status-transition.module'
              ).then((m) => m.WorkflowStatusTransitionModule),
          },
          {
            path: 'equips/types-motor',
            loadChildren: () =>
              import('../components/types-motor/types-motor.module').then(
                (m) => m.TypesMotorModule,
              ),
          },
          {
            path: 'equips/act-sit',
            loadChildren: () =>
              import('../components/act-sit/act-sit.module').then(
                (m) => m.ActSitModule,
              ),
          },
          {
            path: 'equips/tech-states',
            loadChildren: () =>
              import('../components/tech-states/tech-states.module').then(
                (m) => m.TechStatesModule,
              ),
          },
          {
            path: 'equips/eq-groups',
            loadChildren: () =>
              import('../components/eq-groups/eq-groups.module').then(
                (m) => m.EqGroupsModule,
              ),
          },
          {
            path: 'equips/clas-eq',
            loadChildren: () =>
              import('../components/clas-eq/clas-eq.module').then(
                (m) => m.ClasEqModule,
              ),
          },
        ],
      },
      {
        path: 'equipsGeneral',
        children: [
          {
            path: 'equips/equip-types',
            loadChildren: () =>
              import('../components/equip-types/equip-types.module').then(
                (m) => m.EquipTypesModule,
              ),
          },
          {
            path: 'equips/brands',
            loadChildren: () =>
              import('../components/brands/brands.module').then(
                (m) => m.BrandModule,
              ),
          },
          {
            path: 'equips/models',
            loadChildren: () =>
              import('../components/gest-models/gest-models.module').then(
                (m) => m.GestModelsModule,
              ),
          },
          {
            path: 'equips/machinery-type',
            loadChildren: () =>
              import('../components/machinery-type/machinery-type.module').then(
                (m) => m.MachineryTypeModule,
              ),
          },
          {
            path: 'equips/low-components',
            loadChildren: () =>
              import('../components/low-components/low-components.module').then(
                (m) => m.LowComponentsModule,
              ),
          },
          {
            path: 'equips/state-low-components',
            loadChildren: () =>
              import(
                '../components/state-low-components/state-low-components.module'
              ).then((m) => m.StateLowComponentsModule),
          },
        ],
      },
      {
        path: 'exploitation',
        children: [
          {
            path: 'ops',
            loadChildren: () =>
              import('../components/exploitation/ops/ops.module').then(
                (m) => m.OpsModule,
              ),
          },
          {
            path: 'model_126254',
            loadChildren: () =>
              import(
                '../components/exploitation/model-126254/model-126254.module'
              ).then((m) => m.Model126254Module),
          },
          {
            path: 'types_fuel',
            loadChildren: () =>
              import(
                '../components/exploitation/type-fuel/fuel-type.module'
              ).then((m) => m.FuelTypeModule),
          },
          {
            path: 'equipment_standards',
            loadChildren: () =>
              import(
                '../components/exploitation/equipment-standard/equipment-standard.module'
              ).then((m) => m.EquipmentStandardModule),
          },
          {
            path: 'consumption-index',
            loadChildren: () =>
              import(
                'src/app/feature/components/exploitation/consumption-index/consumption-index.module'
              ).then((m) => m.ConsumptionIndexModule),
          },
          {
            path: 'tarifa-horaria',
            children: [
              {
                path: 'salary-scale',
                loadChildren: () =>
                  import(
                    '../components/exploitation/tarifa-horaria/salary-scale/salary-scale.module'
                  ).then((m) => m.SalaryScaleModule),
              },
              {
                path: 'salary-group',
                loadChildren: () =>
                  import(
                    '../components/exploitation/tarifa-horaria/salary-group/salary-group.module'
                  ).then((m) => m.SalaryGroupModule),
              },
              {
                path: 'insurance-rate',
                loadChildren: () =>
                  import(
                    '../components/exploitation/tarifa-horaria/insurance-rate/insurance-rate.module'
                  ).then((m) => m.InsuranceRateModule),
              },
              {
                path: 'tax-type',
                loadChildren: () =>
                  import(
                    '../components/exploitation/tarifa-horaria/tax-type/tax-type.module'
                  ).then((m) => m.TaxTypeModule),
              },
              {
                path: 'repair-coeff',
                loadChildren: () =>
                  import(
                    '../components/exploitation/tarifa-horaria/repair-coeff/repair-coeff.module'
                  ).then((m) => m.RepairCoeffModule),
              },
              {
                path: 'price-parameter',
                loadChildren: () =>
                  import(
                    '../components/exploitation/tarifa-horaria/price-parameter/price-parameter.module'
                  ).then((m) => m.PriceParameterModule),
              },
              {
                path: 'equipment-hourly-cost-profile',
                loadChildren: () =>
                  import(
                    '../components/exploitation/tarifa-horaria/equipment-hourly-cost-profile/equipment-hourly-cost-profile.module'
                  ).then((m) => m.EquipmentHourlyCostProfileModule),
              },
            ],
          },
        ],
      },

      {
        path: 'reports',
        children: [
          {
            path: 'inv-reports',
            loadChildren: () =>
              import(
                '../components/reports/reports-filtering/reports-filtering.module'
              ).then((m) => m.ReportsFilteringModule),
          },
          {
            path: 'report406',
            loadChildren: () =>
              import('../components/reports/report406/report406.module').then(
                (m) => m.Report406Module,
              ),
          },
          {
            path: 'report411',
            loadChildren: () =>
              import('../components/reports/report411/report411.module').then(
                (m) => m.Report411Module,
              ),
          },
          {
            path: 'report415',
            loadChildren: () =>
              import('../components/reports/report415/report415.module').then(
                (m) => m.Report415Module,
              ),
          },
          {
            path: 'reportEntityAndBrand',
            loadChildren: () =>
              import(
                '../components/reports/report-entity-and-brand/report-entity-and-brand.module'
              ).then((m) => m.ReportEntityAndBrandModule),
          },
          {
            path: 'report-motor-without-serial-number',
            loadChildren: () =>
              import(
                '../components/reports/report-motor-without-serial-number/report-motor-without-serial-number.module'
              ).then((m) => m.ReportMotorWithoutSerialNumberModule),
          },
          {
            path: 'report-equipment-without-serial-number',
            loadChildren: () =>
              import(
                '../components/reports/report-equipment-without-serial-number/report-equipment-without-serial-number.module'
              ).then((m) => m.ReportEquipmentWithoutSerialNumberModule),
          },
          {
            path: 'report-unregistered-equipment',
            loadChildren: () =>
              import(
                '../components/reports/report-unregistered-equipment/report-unregistered-equipment.module'
              ).then((m) => m.ReportUnregisteredEquipmentModule),
          },
          {
            path: 'report110',
            loadChildren: () =>
              import(
                '../components/reports/report110/report-equipments-with-same-registration.module'
              ).then((m) => m.ReportEquipmentsWithSameRegistrationModule),
          },
          {
            path: 'report-depreciation',
            loadChildren: () =>
              import(
                '../components/reports/report-depreciation/report-depreciation.module'
              ).then((m) => m.ReportDepreciationModule),
          },
          {
            path: 'report-equipments-by-engine-type',
            loadChildren: () =>
              import(
                '../components/reports/report-equipment-by-engine-type/report-equipment-by-engine-type.module'
              ).then((m) => m.ReportEquipmentByEngineTypeModule),
          },
          {
            path: 'report-equipments-with-engine-without-serial-number',
            loadChildren: () =>
              import(
                '../components/reports/report-equipment-with-engine-without-serial-number/report-equipment-with-engine-without-serial-number.module'
              ).then(
                (m) => m.ReportEquipmentWithEngineWithoutSerialNumberModule,
              ),
          },
          {
            path: 'report-equipments-with-repeated-inventory-number',
            loadChildren: () =>
              import(
                '../components/reports/report-equipments-with-repeated-inventory-number/report-equipments-with-repeated-inventory-number.module'
              ).then((m) => m.ReportEquipmentWithRepeatedInventoryNumberModule),
          },
          {
            path: 'report-unsuscribe-request',
            loadChildren: () =>
              import(
                '../components/reports/report-unsuscribe-request/report-unsuscribe-request.module'
              ).then((m) => m.ReportUnsuscribeRequestModule),
          },
          {
            path: 'report-equip-by-osde',
            loadChildren: () =>
              import(
                '../components/reports/report-equip-by-osde/report-equip-by-osde.module'
              ).then((m) => m.ReportEquipByOsdeModule),
          },
          {
            path: 'report-filtered-fields',
            loadChildren: () =>
              import(
                '../components/reports/report-filtered-fields/report-filtered-fields.module'
              ).then((m) => m.ReportFilteredFieldsModule),
          },
          {
            path: 'report-overdue-requests-discharge-transfer',
            loadChildren: () =>
              import(
                '../components/reports/report-overdue-requests-discharge-transfer/report-overdue-requests-discharge-transfer.module'
              ).then((m) => m.ReportOverdueRequestsDischargeTransferModule),
          },
        ],
      },

      {
        path: 'requests-for-downgrades',
        children: [
          {
            path: 'requests-for-technical-downgrades',
            loadChildren: () =>
              import(
                '@feature/components/requests-for-downgrades/list-requests-for-technical-downgrades/requests-for-technical-downgrades.module'
              ).then((m) => m.RequestsForTechnicalDowngradesModule),
          },
          {
            path: 'requests-for-transfers-downgrades',
            loadChildren: () =>
              import(
                '../components/requests-for-downgrades/list-requests-for-transfers-downgrades/list-requests-for-transfers-downgrades.module'
              ).then((m) => m.ListRequestsForTransfersDowngradesModule),
          },
          {
            path: 'approved-requests-tech-trans-downgrades',
            loadChildren: () =>
              import(
                '../components/requests-for-downgrades/list-approved-technical-transfers-downgrades/approved-technical-transfers-downgrades.module'
              ).then((m) => m.ApprovedTechnicalTransfersDowngradesModule),
          },
          {
            path: 'approved-technical-downgrades',
            loadChildren: () =>
              import(
                '../components/requests-for-downgrades/list-approved-technical-transfers-downgrades/list-technical/list-technical.module'
              ).then((m) => m.ListTechnicalModule),
          },
        ],
      },
      {
        path: 'coefficients',
        loadChildren: () =>
          import('@feature/components/coefficient/coefficient.module').then(
            (m) => m.CoefficientModule,
          ),
      },
      {
        path: 'oil-types',
        loadChildren: () =>
          import('@feature/components/oil-type/oil-type.module').then(
            (m) => m.OilTypeModule,
          ),
      },
      {
        path: 'grease-types',
        loadChildren: () =>
          import('@feature/components/grease-type/grease-type.module').then(
            (m) => m.GreaseTypeModule,
          ),
      },
      {
        path: 'greases',
        loadChildren: () =>
          import('../components/grease/grease.module').then(
            (m) => m.GreaseModule,
          ),
      },
      {
        path: 'oils',
        loadChildren: () =>
          import('../components/oil/oil.module').then((m) => m.OilModule),
      },
      {
        path: 'fuels',
        loadChildren: () =>
          import('../components/fuel/fuel.module').then((m) => m.FuelModule),
      },
      {
        path: 'insumos',
        loadChildren: () =>
          import('../components/insumo/insumo.module').then(
            (m) => m.InsumoModule,
          ),
      },
    ],
  },

  { path: '', redirectTo: 'nomenclators', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BaseRoutingModule {}
