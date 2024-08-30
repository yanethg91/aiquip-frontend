import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListRoutingModule } from '@feature/components/reports/report-equipment-by-engine-type/list/list-routing.module';
import { ListComponent } from '@feature/components/reports/report-equipment-by-engine-type/list/list.component';
import { MatCard, MatCardContent, MatCardTitle } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { MatTab, MatTabGroup } from '@angular/material/tabs';
import { NormalGridModule } from '@shared/components/normal-grid/normal-grid.module';

@NgModule({
  declarations: [ListComponent],
  imports: [
    CommonModule,
    ListRoutingModule,
    MatCard,
    MatCardContent,
    MatIcon,
    MatTabGroup,
    MatTab,
    MatCardTitle,
    NormalGridModule,
  ],
  exports: [ListComponent],
})
export class ListModule {}
