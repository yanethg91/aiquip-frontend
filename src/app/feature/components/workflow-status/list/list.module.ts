import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListComponent } from '@feature/components/workflow-status/list/list.component';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { DataGridModule } from '@shared/components/data-grid/data-grid.module';
import { MatCardModule } from '@angular/material/card';
import { TitleComponent } from '@shared/components/title/title.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ListRoutingModule } from '@feature/components/workflow-status/list/list-routing.module';

@NgModule({
  declarations: [ListComponent],
  imports: [
    CommonModule,
    ListRoutingModule,
    MatButtonModule,
    MatInputModule,
    MatTableModule,
    FormsModule,
    MatIconModule,
    MatTooltipModule,
    DataGridModule,
    MatCardModule,
    TitleComponent,
    ReactiveFormsModule,
    MatFormFieldModule,
  ],
  exports: [ListComponent],
})
export class ListModule {}
