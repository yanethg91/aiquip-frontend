import { DragDropModule } from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';
import { FlexLayoutModule, FlexModule } from '@angular/flex-layout';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatStepperModule } from '@angular/material/stepper';
import { MatTableModule } from '@angular/material/table';
import { AutoCompleteModule } from '@shared/auto-complete/auto-complete.module';
import { DataGridModule } from '@shared/components/data-grid/data-grid.module';
import { TitleComponent } from '@shared/components/title/title.component';
import { InventaryEquipmentService } from '../inventary-equipment.service';
import { ModalPresenter } from './modal.presenter';
import { ClasEqService } from '@feature/components/clas-eq/clas-eq.service';
import { CountryService } from '@feature/components/clas-eq/country.service';
import { BrandService } from '@feature/components/brands/brands.service';
import { GestModelsService } from '@feature/components/gest-models/gest-models.service';
import { MachineryTypeService } from '@feature/components/machinery-type/machinery-type.service';
import { EquipTypesService } from '@feature/components/equip-types/equip-types.service';

export const MODAL_DEPENDENCIES = {
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatIconModule,
    FlexModule,
    FlexLayoutModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatSelectModule,
    MatDialogModule,
    DragDropModule,
    TitleComponent,
    MatDatepickerModule,
    MatCheckboxModule,
    MatNativeDateModule,
    MatAutocompleteModule,
    MatFormFieldModule,
    AutoCompleteModule,
    DataGridModule,
    MatStepperModule,
    MatTableModule,
  ],
  providers: [
    InventaryEquipmentService,
    ModalPresenter,
    ClasEqService,
    CountryService,
    BrandService,
    GestModelsService,
    MachineryTypeService,
    EquipTypesService,
  ],
};
