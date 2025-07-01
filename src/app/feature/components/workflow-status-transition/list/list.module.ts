import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListComponent } from '@feature/components/workflow-status-transition/list/list.component';
import { ListRoutingModule } from '@feature/components/workflow-status-transition/list/list-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { DataGridModule } from '@shared/components/data-grid/data-grid.module';
import { TitleComponent } from '@shared/components/title/title.component';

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
