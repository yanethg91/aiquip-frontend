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
          import('../components/inventary-equipment/inventary-equipment.module').then(
            (m) => m.InventaryEquipmentModule,
          ),
      },
      {
        path: 'inv-gps-link',
        loadChildren: () =>
          import('../components/inv-gps-link/inv-gps-link.module').then(
            (m) => m.InvGpsLinkModule,
          ),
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
              import('../components/workflow-status/workflow-status.module').then(
                (m) => m.WorkflowStatusModule,
              ),
          },
          {
            path: 'workflow-status-transition',
            loadChildren: () =>
              import('../components/workflow-status-transition/workflow-status-transition.module').then(
                (m) => m.WorkflowStatusTransitionModule,
              ),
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
          {
            path: 'country',
            loadChildren: () =>
              import('../components/country/country.module').then(
                (m) => m.CountryModule,
              ),
          },
          {
            path: 'province',
            loadChildren: () =>
              import('../components/province/province.module').then(
                (m) => m.ProvinceModule,
              ),
          },
          {
            path: 'municipality',
            loadChildren: () =>
              import('../components/municipality/municipality.module').then(
                (m) => m.MunicipalityModule,
              ),
          },
          {
            path: 'legal-person',
            loadChildren: () =>
              import('../components/legal-person/legal-person.module').then(
                (m) => m.LegalPersonModule,
              ),
          },
          {
            path: 'legal-person-registry',
            loadChildren: () =>
              import('../components/legal-person-registry/legal-person-registry.module').then(
                (m) => m.LegalPersonRegistryModule,
              ),
          },
          {
            path: 'structure',
            loadChildren: () =>
              import('../components/structure/structure.module').then(
                (m) => m.StructureModule,
              ),
          },
          {
            path: 'operation',
            loadChildren: () =>
              import('../components/operation/operation.module').then(
                (m) => m.OperationModule,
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
              import('../components/state-low-components/state-low-components.module').then(
                (m) => m.StateLowComponentsModule,
              ),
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
              import('../components/exploitation/model-126254/model-126254.module').then(
                (m) => m.Model126254Module,
              ),
          },
          {
            path: 'types_fuel',
            loadChildren: () =>
              import('../components/exploitation/type-fuel/fuel-type.module').then(
                (m) => m.FuelTypeModule,
              ),
          },
          {
            path: 'equipment_standards',
            loadChildren: () =>
              import('../components/exploitation/equipment-standard/equipment-standard.module').then(
                (m) => m.EquipmentStandardModule,
              ),
          },
          {
            path: 'consumption-index',
            loadChildren: () =>
              import('src/app/feature/components/exploitation/consumption-index/consumption-index.module').then(
                (m) => m.ConsumptionIndexModule,
              ),
          },
          {
            path: 'tarifa-horaria',
            children: [
              {
                path: 'salary-scale',
                loadChildren: () =>
                  import('../components/exploitation/tarifa-horaria/salary-scale/salary-scale.module').then(
                    (m) => m.SalaryScaleModule,
                  ),
              },
              {
                path: 'salary-group',
                loadChildren: () =>
                  import('../components/exploitation/tarifa-horaria/salary-group/salary-group.module').then(
                    (m) => m.SalaryGroupModule,
                  ),
              },
              {
                path: 'insurance-rate',
                loadChildren: () =>
                  import('../components/exploitation/tarifa-horaria/insurance-rate/insurance-rate.module').then(
                    (m) => m.InsuranceRateModule,
                  ),
              },
              {
                path: 'tax-type',
                loadChildren: () =>
                  import('../components/exploitation/tarifa-horaria/tax-type/tax-type.module').then(
                    (m) => m.TaxTypeModule,
                  ),
              },
              {
                path: 'repair-coeff',
                loadChildren: () =>
                  import('../components/exploitation/tarifa-horaria/repair-coeff/repair-coeff.module').then(
                    (m) => m.RepairCoeffModule,
                  ),
              },
              {
                path: 'price-parameter',
                loadChildren: () =>
                  import('../components/exploitation/tarifa-horaria/price-parameter/price-parameter.module').then(
                    (m) => m.PriceParameterModule,
                  ),
              },
              {
                path: 'capital-cost-rule/list',
                loadChildren: () =>
                  import('../components/exploitation/tarifa-horaria/capital-cost-rule/list/list.module').then(
                    (m) => m.ListModule,
                  ),
              },
              {
                path: 'depreciation-rule/list',
                loadChildren: () =>
                  import('../components/exploitation/tarifa-horaria/depreciation-rule/list/list.module').then(
                    (m) => m.ListModule,
                  ),
              },
              {
                path: 'fuel-cost-rule/list',
                loadChildren: () =>
                  import('../components/exploitation/tarifa-horaria/fuel-cost-rule/list/list.module').then(
                    (m) => m.ListModule,
                  ),
              },
              {
                path: 'grease-cost-rule/list',
                loadChildren: () =>
                  import('../components/exploitation/tarifa-horaria/grease-cost-rule/list/list.module').then(
                    (m) => m.ListModule,
                  ),
              },
              {
                path: 'labor-cost-rule/list',
                loadChildren: () =>
                  import('../components/exploitation/tarifa-horaria/labor-cost-rule/list/list.module').then(
                    (m) => m.ListModule,
                  ),
              },
              {
                path: 'oil-cost-rule/list',
                loadChildren: () =>
                  import('../components/exploitation/tarifa-horaria/oil-cost-rule/list/list.module').then(
                    (m) => m.ListModule,
                  ),
              },
              {
                path: 'profit-rule/list',
                loadChildren: () =>
                  import('../components/exploitation/tarifa-horaria/profit-rule/list/list.module').then(
                    (m) => m.ListModule,
                  ),
              },
              {
                path: 'repair-rule/list',
                loadChildren: () =>
                  import('../components/exploitation/tarifa-horaria/repair-rule/list/list.module').then(
                    (m) => m.ListModule,
                  ),
              },
              {
                path: 'social-charge-rule/list',
                loadChildren: () =>
                  import('../components/exploitation/tarifa-horaria/social-charge-rule/list/list.module').then(
                    (m) => m.ListModule,
                  ),
              },
              {
                path: 'tax-rule/list',
                loadChildren: () =>
                  import('../components/exploitation/tarifa-horaria/tax-rule/list/list.module').then(
                    (m) => m.ListModule,
                  ),
              },
              {
                path: 'equipment-hourly-cost-profile',
                loadChildren: () =>
                  import('../components/exploitation/tarifa-horaria/equipment-hourly-cost-profile/equipment-hourly-cost-profile.module').then(
                    (m) => m.EquipmentHourlyCostProfileModule,
                  ),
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
              import('../components/reports/reports-filtering/reports-filtering.module').then(
                (m) => m.ReportsFilteringModule,
              ),
          },
          {
            path: 'reports-extra',
            loadChildren: () =>
              import('../components/reports-extra/reports-extra.module').then(
                (m) => m.ReportsExtraModule,
              ),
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
              import('../components/reports/report-entity-and-brand/report-entity-and-brand.module').then(
                (m) => m.ReportEntityAndBrandModule,
              ),
          },
          {
            path: 'report-motor-without-serial-number',
            loadChildren: () =>
              import('../components/reports/report-motor-without-serial-number/report-motor-without-serial-number.module').then(
                (m) => m.ReportMotorWithoutSerialNumberModule,
              ),
          },
          {
            path: 'report-equipment-without-serial-number',
            loadChildren: () =>
              import('../components/reports/report-equipment-without-serial-number/report-equipment-without-serial-number.module').then(
                (m) => m.ReportEquipmentWithoutSerialNumberModule,
              ),
          },
          {
            path: 'report-unregistered-equipment',
            loadChildren: () =>
              import('../components/reports/report-unregistered-equipment/report-unregistered-equipment.module').then(
                (m) => m.ReportUnregisteredEquipmentModule,
              ),
          },
          {
            path: 'report110',
            loadChildren: () =>
              import('../components/reports/report110/report-equipments-with-same-registration.module').then(
                (m) => m.ReportEquipmentsWithSameRegistrationModule,
              ),
          },
          {
            path: 'report-depreciation',
            loadChildren: () =>
              import('../components/reports/report-depreciation/report-depreciation.module').then(
                (m) => m.ReportDepreciationModule,
              ),
          },
          {
            path: 'report-equipments-by-engine-type',
            loadChildren: () =>
              import('../components/reports/report-equipment-by-engine-type/report-equipment-by-engine-type.module').then(
                (m) => m.ReportEquipmentByEngineTypeModule,
              ),
          },
          {
            path: 'report-equipments-with-engine-without-serial-number',
            loadChildren: () =>
              import('../components/reports/report-equipment-with-engine-without-serial-number/report-equipment-with-engine-without-serial-number.module').then(
                (m) => m.ReportEquipmentWithEngineWithoutSerialNumberModule,
              ),
          },
          {
            path: 'report-equipments-with-repeated-inventory-number',
            loadChildren: () =>
              import('../components/reports/report-equipments-with-repeated-inventory-number/report-equipments-with-repeated-inventory-number.module').then(
                (m) => m.ReportEquipmentWithRepeatedInventoryNumberModule,
              ),
          },
          {
            path: 'report-unsuscribe-request',
            loadChildren: () =>
              import('../components/reports/report-unsuscribe-request/report-unsuscribe-request.module').then(
                (m) => m.ReportUnsuscribeRequestModule,
              ),
          },
          {
            path: 'report-equip-by-osde',
            loadChildren: () =>
              import('../components/reports/report-equip-by-osde/report-equip-by-osde.module').then(
                (m) => m.ReportEquipByOsdeModule,
              ),
          },
          {
            path: 'report-filtered-fields',
            loadChildren: () =>
              import('../components/reports/report-filtered-fields/report-filtered-fields.module').then(
                (m) => m.ReportFilteredFieldsModule,
              ),
          },
          {
            path: 'sie-c-workshops',
            loadChildren: () =>
              import('../components/sie-c-workshops/sie-c-workshops.module').then(
                (m) => m.SieCWorkshopsModule,
              ),
          },
          {
            path: 'report-overdue-requests-discharge-transfer',
            loadChildren: () =>
              import('../components/reports/report-overdue-requests-discharge-transfer/report-overdue-requests-discharge-transfer.module').then(
                (m) => m.ReportOverdueRequestsDischargeTransferModule,
              ),
          },
        ],
      },

      {
        path: 'requests-for-downgrades',
        children: [
          {
            path: 'requests-for-technical-downgrades',
            loadChildren: () =>
              import('@feature/components/requests-for-downgrades/list-requests-for-technical-downgrades/requests-for-technical-downgrades.module').then(
                (m) => m.RequestsForTechnicalDowngradesModule,
              ),
          },
          {
            path: 'requests-for-transfers-downgrades',
            loadChildren: () =>
              import('../components/requests-for-downgrades/list-requests-for-transfers-downgrades/list-requests-for-transfers-downgrades.module').then(
                (m) => m.ListRequestsForTransfersDowngradesModule,
              ),
          },
          {
            path: 'approved-requests-tech-trans-downgrades',
            loadChildren: () =>
              import('../components/requests-for-downgrades/list-approved-technical-transfers-downgrades/approved-technical-transfers-downgrades.module').then(
                (m) => m.ApprovedTechnicalTransfersDowngradesModule,
              ),
          },
          {
            path: 'approved-technical-downgrades',
            loadChildren: () =>
              import('../components/requests-for-downgrades/list-approved-technical-transfers-downgrades/list-technical/list-technical.module').then(
                (m) => m.ListTechnicalModule,
              ),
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
      {
        path: 'mnt',
        children: [
          {
            path: 'mtp1',
            loadChildren: () =>
              import('../components/mtp1/mtp1.module').then(
                (m) => m.Mtp1Module,
              ),
          },
          {
            path: 'mtp4-2',
            loadChildren: () =>
              import('../components/mtp4-2/mtp4-2.module').then(
                (m) => m.Mtp42Module,
              ),
          },
          {
            path: 'mtp5',
            loadChildren: () =>
              import('../components/mtp5/mtp5.module').then(
                (m) => m.Mtp5Module,
              ),
          },
          {
            path: 'mtp6',
            loadChildren: () =>
              import('../components/mtp6/mtp6.module').then(
                (m) => m.Mtp6Module,
              ),
          },
          {
            path: 'mtp10',
            loadChildren: () =>
              import('../components/mtp10/mtp10.module').then(
                (m) => m.Mtp10Module,
              ),
          },
          {
            path: 'mtp11',
            loadChildren: () =>
              import('../components/mtp11/mtp11.module').then(
                (m) => m.Mtp11Module,
              ),
          },
          {
            path: 'mtp12',
            loadChildren: () =>
              import('../components/mtp12/mtp12.module').then(
                (m) => m.Mtp12Module,
              ),
          },
          {
            path: 'mtp13',
            loadChildren: () =>
              import('../components/mtp13/mtp13.module').then(
                (m) => m.Mtp13Module,
              ),
          },
        ],
      },
      {
        path: 'rep',
        children: [
          {
            path: 'mtp8',
            loadChildren: () =>
              import('../components/mtp8/mtp8.module').then(
                (m) => m.Mtp8Module,
              ),
          },
          {
            path: 'mtp9',
            loadChildren: () =>
              import('../components/mtp9/mtp9.module').then(
                (m) => m.Mtp9Module,
              ),
          },
          {
            path: 'nt1',
            loadChildren: () =>
              import('../components/nt1/nt1.module').then((m) => m.Nt1Module),
          },
          {
            path: 'nt2',
            loadChildren: () =>
              import('../components/nt2/nt2.module').then((m) => m.Nt2Module),
          },
          {
            path: 'nt3',
            loadChildren: () =>
              import('../components/nt3/nt3.module').then((m) => m.Nt3Module),
          },
          {
            path: 'nt4',
            loadChildren: () =>
              import('../components/nt4/nt4.module').then((m) => m.Nt4Module),
          },
          {
            path: 't4',
            loadChildren: () =>
              import('../components/t4/t4.module').then((m) => m.T4Module),
          },
        ],
      },
      {
        path: 'bal',
        children: [
          {
            path: 'model1',
            loadChildren: () =>
              import('../components/model1/model1.module').then(
                (m) => m.Model1Module,
              ),
          },
          {
            path: 'mechanization',
            loadChildren: () =>
              import('../components/balance-mechanization/balance-mechanization.module').then(
                (m) => m.BalanceMechanizationModule,
              ),
          },
          {
            path: 'balance-indicators',
            loadChildren: () =>
              import('../components/balance-indicators/balance-indicators.module').then(
                (m) => m.BalanceIndicatorsModule,
              ),
          },
          {
            path: 'model2',
            loadChildren: () =>
              import('../components/model2/model2.module').then(
                (m) => m.Model2Module,
              ),
          },
          {
            path: 'c39',
            loadChildren: () =>
              import('../components/c39/c39.module').then(
                (m) => m.BalanceC39Module,
              ),
          },
          {
            path: 'validation',
            loadChildren: () =>
              import('../components/validation/validation.module').then(
                (m) => m.BalanceValidationModule,
              ),
          },
        ],
      },
      {
        path: 'inv',
        children: [
          {
            path: 'inv-component',
            loadChildren: () =>
              import('../components/inv-component/inv-component.module').then(
                (m) => m.InvComponentModule,
              ),
          },
          {
            path: 'inv-decommissioning-document',
            loadChildren: () =>
              import('../components/inv-decommissioning-document/inv-decommissioning-document.module').then(
                (m) => m.InvDecommissioningDocumentModule,
              ),
          },
          {
            path: 'inv-decommissioning-request',
            loadChildren: () =>
              import('../components/inv-decommissioning-request/inv-decommissioning-request.module').then(
                (m) => m.InvDecommissioningRequestModule,
              ),
          },
          {
            path: 'inv-decommissioning-transfer-request',
            loadChildren: () =>
              import('../components/inv-decommissioning-transfer-request/inv-decommissioning-transfer-request.module').then(
                (m) => m.InvDecommissioningTransferRequestModule,
              ),
          },
          {
            path: 'inv-depreciation',
            loadChildren: () =>
              import('../components/inv-depreciation/inv-depreciation.module').then(
                (m) => m.InvDepreciationModule,
              ),
          },
          {
            path: 'inv-equipment',
            loadChildren: () =>
              import('../components/inv-equipment/inv-equipment.module').then(
                (m) => m.InvEquipmentModule,
              ),
          },
          {
            path: 'inv-operator-assignment',
            loadChildren: () =>
              import('../components/inv-operator-assignment/inv-operator-assignment.module').then(
                (m) => m.InvOperatorAssignmentModule,
              ),
          },
          {
            path: 'inv-technical-sheet',
            loadChildren: () =>
              import('../components/inv-technical-sheet/inv-technical-sheet.module').then(
                (m) => m.InvTechnicalSheetModule,
              ),
          },
          {
            path: 'inv-transfer',
            loadChildren: () =>
              import('../components/inv-transfer/inv-transfer.module').then(
                (m) => m.InvTransferModule,
              ),
          },
          {
            path: 'inv-weekly-paralysis',
            loadChildren: () =>
              import('../components/inv-weekly-paralysis/inv-weekly-paralysis.module').then(
                (m) => m.InvWeeklyParalysisModule,
              ),
          },
        ],
      },
      {
        path: 'exp',
        children: [
          {
            path: 'analysis-c35',
            loadChildren: () =>
              import('../components/analysis-c35/analysis-c35.module').then(
                (m) => m.AnalysisC35Module,
              ),
          },
          {
            path: 'analysis-c37',
            loadChildren: () =>
              import('../components/analysis-c37/analysis-c37.module').then(
                (m) => m.AnalysisC37Module,
              ),
          },
          {
            path: 'analysis-c38-1',
            loadChildren: () =>
              import('../components/analysis-c38-1/analysis-c38-1.module').then(
                (m) => m.AnalysisC38_1Module,
              ),
          },
          {
            path: 'analysis-c38-2',
            loadChildren: () =>
              import('../components/analysis-c38-2/analysis-c38-2.module').then(
                (m) => m.AnalysisC38_2Module,
              ),
          },
          {
            path: 'form-126-204',
            loadChildren: () =>
              import('../components/form-126-204/form-126-204.module').then(
                (m) => m.Form126_204Module,
              ),
          },
          {
            path: 'form-126-241',
            loadChildren: () =>
              import('../components/form-126-241/form-126-241.module').then(
                (m) => m.Form126_241Module,
              ),
          },
          {
            path: 'form-126-254',
            loadChildren: () =>
              import('../components/form-126-254/form-126-254.module').then(
                (m) => m.Form126_254Module,
              ),
          },
          {
            path: 'fuel-consumption',
            loadChildren: () =>
              import('../components/fuel-consumption/fuel-consumption.module').then(
                (m) => m.FuelConsumptionModule,
              ),
          },
          {
            path: 'production-c33',
            loadChildren: () =>
              import('../components/production-c33/production-c33.module').then(
                (m) => m.ProductionC33Module,
              ),
          },
          {
            path: 'tariff',
            loadChildren: () =>
              import('../components/tariff/tariff.module').then(
                (m) => m.TariffModule,
              ),
          },
          {
            path: 'tire-battery',
            loadChildren: () =>
              import('../components/tire-battery/tire-battery.module').then(
                (m) => m.TireBatteryModule,
              ),
          },
          {
            path: 'utilization-c34',
            loadChildren: () =>
              import('../components/utilization-c34/utilization-c34.module').then(
                (m) => m.UtilizationC34Module,
              ),
          },
          {
            path: 'km-record',
            loadChildren: () =>
              import('../components/km-record/km-record.module').then(
                (m) => m.KmRecordModule,
              ),
          },
          {
            path: 'work-order-c32a',
            loadChildren: () =>
              import('../components/work-order-c32a/work-order-c32a.module').then(
                (m) => m.WorkOrderC32AModule,
              ),
          },
          {
            path: 'hoja-ruta',
            loadChildren: () =>
              import('../components/hoja-ruta/hoja-ruta.module').then(
                (m) => m.HojaRutaModule,
              ),
          },
        ],
      },
      {
        path: 'inf',
        children: [
          {
            path: 'audit-log',
            loadChildren: () =>
              import('../components/audit-log/audit-log.module').then(
                (m) => m.AuditLogModule,
              ),
          },
          {
            path: 'digital-expediente',
            loadChildren: () =>
              import('../components/digital-expediente/digital-expediente.module').then(
                (m) => m.DigitalExpedienteModule,
              ),
          },
          {
            path: 'historical-series',
            loadChildren: () =>
              import('../components/historical-series/historical-series.module').then(
                (m) => m.HistoricalSeriesModule,
              ),
          },
          {
            path: 'indicator-dashboard',
            loadChildren: () =>
              import('../components/indicator-dashboard/indicator-dashboard.module').then(
                (m) => m.IndicatorDashboardModule,
              ),
          },
          {
            path: 'notification',
            loadChildren: () =>
              import('../components/notification/notification.module').then(
                (m) => m.NotificationModule,
              ),
          },
          {
            path: 'report-config',
            loadChildren: () =>
              import('../components/report-config/report-config.module').then(
                (m) => m.ReportConfigModule,
              ),
          },
          {
            path: 'user-role',
            loadChildren: () =>
              import('../components/user-role/user-role.module').then(
                (m) => m.UserRoleModule,
              ),
          },
        ],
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
