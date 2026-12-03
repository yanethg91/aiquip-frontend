import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListRoutingModule } from './list-routing.module';
import { InsumoComponent } from './insumo.component';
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
import { ButtonWithLoadingModule } from '@shared/components/button-with-loading/button-with-loading.component';
import { MatDialogModule } from '@angular/material/dialog';

@NgModule({
  declarations: [
    InsumoComponent,
  ],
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
    ButtonWithLoadingModule,
    MatDialogModule,
  ],
  exports: [InsumoComponent],
})
export class ListModule {}
