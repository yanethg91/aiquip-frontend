import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListComponent } from './list.component';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ListRoutingModule } from '@feature/components/reports/report-entity-and-brand/list/list-routing.module';
import { MatTabsModule } from '@angular/material/tabs';
import { DataGridModule } from '@shared/components/data-grid/data-grid.module';
import { MatTableModule } from '@angular/material/table';

@NgModule({
  declarations: [ListComponent],
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    ListRoutingModule,
    MatTabsModule,
    DataGridModule,
    MatTableModule,
  ],
  exports: [ListComponent],
})
export class ListModule {}
