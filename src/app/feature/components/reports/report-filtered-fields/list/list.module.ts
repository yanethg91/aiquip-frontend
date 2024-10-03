import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTooltipModule } from '@angular/material/tooltip';
import { DataGridModule } from '@shared/components/data-grid/data-grid.module';
import { MatCardModule } from '@angular/material/card';
import { TitleComponent } from '@shared/components/title/title.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTabsModule } from '@angular/material/tabs';
import { NormalGridModule } from '@shared/components/normal-grid/normal-grid.module';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { ListRoutingModule } from '@feature/components/reports/report-filtered-fields/list/list-routing.module';
import { ListComponent } from '@feature/components/reports/report-filtered-fields/list/list.component';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';

@NgModule({
  declarations: [ListComponent],
  imports: [
    CommonModule,
    ListRoutingModule,
    MatIconModule,
    MatTableModule,
    MatInputModule,
    MatButtonModule,
    NormalGridModule,
    MatTabsModule,
    MatFormFieldModule,
    FormsModule,
    ReactiveFormsModule,
    TitleComponent,
    MatCardModule,
    DataGridModule,
    MatTooltipModule,
    MatCheckboxModule,
    MatMenuModule,
    MatDividerModule,
  ],
  exports: [ListComponent],
})
export class ListModule {}
