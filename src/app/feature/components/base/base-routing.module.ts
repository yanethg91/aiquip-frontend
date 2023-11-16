// @Autor:Gianni Martinez
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BaseComponent } from './base.component';

const routes: Routes = [
  {
    path: '',
    component: BaseComponent,
    children: [
      {
        path: 'nomenclators',
        children: [
          {
            path: 'people',
            loadChildren: () =>
              import('../people/people.module').then((m) => m.PeopleModule),
          },
          {
            path: 'equips/types-motor',
            loadChildren: () =>
              import('../types-motor/types-motor.module').then(
                (m) => m.TypesMotorModule,
              ),
          },
          {
            path: 'equips/act-sit',
            loadChildren: () =>
              import('../act-sit/act-sit.module').then((m) => m.ActSitModule),
          },
          {
            path: 'equips/tech-states',
            loadChildren: () =>
              import('../tech-states/tech-states.module').then(
                (m) => m.TechStatesModule,
              ),
          },
          {
            path: 'equips/eq-groups',
            loadChildren: () =>
              import('../eq-groups/eq-groups.module').then(
                (m) => m.EqGroupsModule,
              ),
          },
          {
            path: 'equips/clas-eq',
            loadChildren: () =>
              import('../clas-eq/clas-eq.module').then((m) => m.ClasEqModule),
          },
        ],
      },
      {
        path: 'equipsGeneral',
        children: [
          {
            path: 'equips/equip-types',
            loadChildren: () =>
              import('../equip-types/equip-types.module').then(
                (m) => m.EquipTypesModule,
              ),
          },
          {
            path: 'equips/brands',
            loadChildren: () =>
              import('../brands/brands.module').then((m) => m.BrandModule),
          },
          {
            path: 'equips/models',
            loadChildren: () =>
              import('../gest-models/gest-models.module').then(
                (m) => m.GestModelsModule,
              ),
          },
          {
            path: 'equips/machinery-type',
            loadChildren: () =>
              import('../machinery-type/machinery-type.module').then(
                (m) => m.MachineryTypeModule,
              ),
          },
          {
            path: 'equips/low-components',
            loadChildren: () =>
              import('../low-components/low-components.module').then(
                (m) => m.LowComponentsModule,
              ),
          },
          {
            path: 'equips/state-low-components',
            loadChildren: () =>
              import(
                '../state-low-components/state-low-components.module'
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
              import('../exploitation/ops/ops.module').then((m) => m.OpsModule),
          },
        ],
      },
      {
        path: 'inv-eq',
        loadChildren: () =>
          import('../inv-eq/inv-eq.module').then((m) => m.InvEqModule),
      },
      {
        path: 'reports',
        children: [
          {
            path: 'inv-reports',
            loadChildren: () =>
              import(
                '../reports/reports-filtering/reports-filtering.module'
              ).then((m) => m.ReportsFilteringModule),
          },
          {
            path: 'report406',
            loadChildren: () =>
              import('../reports/report406/report406.module').then(
                (m) => m.Report406Module,
              ),
          },
          {
            path: 'report411',
            loadChildren: () =>
              import('../reports/report411/report411.module').then(
                (m) => m.Report411Module,
              ),
          },
          {
            path: 'report415',
            loadChildren: () =>
              import('../reports/report415/report415.module').then(
                (m) => m.Report415Module,
              ),
          },
          {
            path: 'reportEntityAndBrand',
            loadChildren: () =>
              import(
                '../reports/report-entity-and-brand/report-entity-and-brand.module'
              ).then((m) => m.ReportEntityAndBrandModule),
          },
          {
            path: 'report-motor-without-serial-number',
            loadChildren: () =>
              import(
                '../reports/report-motor-without-serial-number/report-motor-without-serial-number.module'
              ).then((m) => m.ReportMotorWithoutSerialNumberModule),
          },
          {
            path: 'report-unregistered-equipment',
            loadChildren: () =>
              import(
                '../reports/report-unregistered-equipment/report-unregistered-equipment.module'
              ).then((m) => m.ReportUnregisteredEquipment),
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
