import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { PeopleService } from '@feature/components/people/people.service';
import { ButtonWithLoadingModule } from '@shared/components/button-with-loading/button-with-loading.component';
import { DataGridModule } from '@shared/components/data-grid/data-grid.module';
import { TitleComponent } from '@shared/components/title/title.component';
import { UploadModule } from '@shared/components/upload/upload.module';
import { InventaryEquipmentService } from '../inventary-equipment.service';
import { ListRoutingModule } from './list-routing.module';
import { ListComponent } from './list.component';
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
    ListRoutingModule,
    MatTooltipModule,
    DataGridModule,
    MatCardModule,
    TitleComponent,
    ReactiveFormsModule,
    UploadModule,
    MatFormFieldModule,
    ButtonWithLoadingModule,
  ],
  exports: [ListComponent],
  providers: [InventaryEquipmentService, PeopleService],
})
export class ListModuleT {}
