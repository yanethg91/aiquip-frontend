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
import { MatTooltipModule } from '@angular/material/tooltip';
import { ActSitService } from '@feature/components/act-sit/act-sit.service';
import { BrandService } from '@feature/components/brands/brands.service';
import { ClasEqService } from '@feature/components/clas-eq/clas-eq.service';
import { CountryService } from '@feature/components/clas-eq/country.service';
import { EquipTypesService } from '@feature/components/equip-types/equip-types.service';
import { GestModelsService } from '@feature/components/gest-models/gest-models.service';
import { MachineryTypeService } from '@feature/components/machinery-type/machinery-type.service';
import { TechStatesService } from '@feature/components/tech-states/tech-states.service';
import { TypesMotorService } from '@feature/components/types-motor/types-motor.service';
import { AutoCompleteModule } from '@shared/auto-complete/auto-complete.module';
import { DataGridModule } from '@shared/components/data-grid/data-grid.module';
import { TitleComponent } from '@shared/components/title/title.component';
import { UploadModule } from '@shared/components/upload/upload.module';
import { AiDirectiveModule } from '@shared/directives/ai-directive.module';
import { ProvinceService } from '@shared/services/province.service';
import { UomService } from '@shared/services/uom.service';
import { BatteryDataService } from '../extra-data/battery-data.service';
import { EngineDataService } from '../extra-data/engine-data.service';
import { ExtraDataBase } from '../extra-data/extra-data-base.class';
import { WheelDataService } from '../extra-data/wheel-data.service';
import { InventaryEquipmentService } from '../inventary-equipment.service';
import { ModalPresenter } from './modal.presenter';
import { LegalPersonService } from '@shared/services/legalPerson.service';
import { UploadService } from '@shared/components/upload/upload.service';
import { MatExpansionModule } from '@angular/material/expansion';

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
    MatTooltipModule,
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
    AiDirectiveModule,
    MatExpansionModule,
    UploadModule,
  ],
  providers: [
    ExtraDataBase,
    InventaryEquipmentService,
    ModalPresenter,
    ClasEqService,
    CountryService,
    BrandService,
    GestModelsService,
    MachineryTypeService,
    EquipTypesService,
    ActSitService,
    TechStatesService,
    UomService,
    ProvinceService,
    WheelDataService,
    EngineDataService,
    BatteryDataService,
    TypesMotorService,
    LegalPersonService,
    UploadService,
  ],
};
