import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ConsumoCombustibleComponent } from './consumo-combustible.component';
import { RepuestosTalleresComponent } from './repuestos-talleres.component';
import { ExplotacionConsolidadaComponent } from './explotacion-consolidada.component';
import { Consolidados126Component } from './consolidados-126.component';
import { HistoricoCambiosComponent } from './historico-cambios.component';

const routes: Routes = [
  { path: 'consumo-combustible', component: ConsumoCombustibleComponent },
  { path: 'repuestos-talleres', component: RepuestosTalleresComponent },
  { path: 'explotacion-consolidada', component: ExplotacionConsolidadaComponent },
  { path: 'consolidados-126', component: Consolidados126Component },
  { path: 'historico-cambios', component: HistoricoCambiosComponent },
  { path: '', redirectTo: 'explotacion-consolidada', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ReportsExtraRoutingModule {}
