// @Autor:Gianni Martinez
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { BaseComponent } from './base.component';

const routes: Routes = [
  {
    path: 'nomenclators',
    component: BaseComponent,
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
            (m) => m.TypesMotorModule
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
            (m) => m.TechStatesModule
          ),
      },
      {
        path: 'equips/eq-groups',
        loadChildren: () =>
          import('../eq-groups/eq-groups.module').then((m) => m.EqGroupsModule),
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
    component: BaseComponent,
    children: [
      {
        path: 'inv-eq',
        loadChildren: () =>
          import('../inv-eq/inv-eq.module').then((m) => m.InvEqModule),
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
