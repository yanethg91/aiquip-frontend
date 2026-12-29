import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportsExtraRoutingModule } from './reports-extra-routing.module';

/**
 * Reportes del cierre v3 (RF-MNT-05/16, RF-REP-02/03/10/11, RF-EXP-09/10/13/27/28,
 * RF-INF-13, RF-EXP-23/24, RF-INV-19). Los componentes son standalone y se
 * registran directamente en el routing.
 */
@NgModule({
  declarations: [],
  imports: [CommonModule, ReportsExtraRoutingModule],
})
export class ReportsExtraModule {}
