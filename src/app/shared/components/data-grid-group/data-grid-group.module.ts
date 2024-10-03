import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataGridGroupComponent } from './component/data-grid-group.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import {
  MatPaginatorIntl,
  MatPaginatorModule,
} from '@angular/material/paginator';
import { MatIconModule } from '@angular/material/icon';
import { MatRadioModule } from '@angular/material/radio';
import { MatTableModule } from '@angular/material/table';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSortModule } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { DataGridPaginatorIntl } from '../data-grid/injectable/data-grid-paginator-intl';
import {
  MatColumnTableComponent,
  MatErrorDataComponent,
  MatFooterCellComponent,
  MatFooterComponent,
  MatOptionTableComponent,
  MatPaginatorDataTableComponent,
  MatSelectFooterCellComponent,
} from '@shared/components/data-grid-group/component/complementary';

@NgModule({
  declarations: [
    DataGridGroupComponent,
    MatPaginatorDataTableComponent,
    MatErrorDataComponent,
    MatColumnTableComponent,
    MatOptionTableComponent,
    MatFooterComponent,
    MatFooterCellComponent,
    MatSelectFooterCellComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatInputModule,
    MatCheckboxModule,
    MatPaginatorModule,
    MatIconModule,
    MatRadioModule,
    MatTableModule,
    MatMenuModule,
    MatTooltipModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatProgressBarModule,
    MatSortModule,
    MatButtonModule,
  ],
  exports: [
    DataGridGroupComponent,
    MatPaginatorDataTableComponent,
    MatErrorDataComponent,
    MatColumnTableComponent,
    MatOptionTableComponent,
    MatFooterComponent,
    MatFooterCellComponent,
    MatSelectFooterCellComponent,
  ],
  providers: [{ provide: MatPaginatorIntl, useClass: DataGridPaginatorIntl }],
})
export class DataGridGroupModule {}
