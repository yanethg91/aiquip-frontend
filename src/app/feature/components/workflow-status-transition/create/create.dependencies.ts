import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { FlexLayoutModule, FlexModule } from '@angular/flex-layout';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSelectModule } from '@angular/material/select';
import { MatDialogModule } from '@angular/material/dialog';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { TitleComponent } from '@shared/components/title/title.component';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatNativeDateModule } from '@angular/material/core';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatFormFieldModule } from '@angular/material/form-field';
import { AutoCompleteModule } from '@shared/auto-complete/auto-complete.module';
import { DataGridModule } from '@shared/components/data-grid/data-grid.module';
import { MatStepperModule } from '@angular/material/stepper';
import { MatTableModule } from '@angular/material/table';
import { AiDirectiveModule } from '@shared/directives/ai-directive.module';
import { UploadModule } from '@shared/components/upload/upload.module';
import { ExtraDataBase } from '@feature/components/inventary-equipment/extra-data/extra-data-base.class';
import { WorkflowStatusService } from '@feature/components/workflow-status/workflow-status.service';
import { CreatePresenter } from '@feature/components/workflow-status-transition/create/create.presenter';
import { WorkflowStatusDataService } from '@feature/components/workflow-status-transition/extra-data/workflow-status-data.service';
import { TechLowTypeService } from '@feature/components/workflow-status-transition/tech-low-type.service';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { AllLegalPersonComponent } from '@feature/components/workflow-status-transition/complementary/all-legal-person/all-legal-person.component';
import { AllLegalPersonService } from '@feature/components/workflow-status-transition/complementary/all-legal-person/all-legal-person.service';
import { SelectedLegalPersonService } from '@feature/components/workflow-status-transition/complementary/selected-legal-person/selected-legal-person.service';
import { SelectedLegalPersonComponent } from '@feature/components/workflow-status-transition/complementary/selected-legal-person/selected-legal-person.component';
import {
  AllLegalPersonModule
} from "@feature/components/workflow-status-transition/complementary/all-legal-person/all-legal-person.module";
import {
  SelectedLegalPersonModule
} from "@feature/components/workflow-status-transition/complementary/selected-legal-person/selected-legal-person.module";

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
    UploadModule,
    MatProgressSpinner,
    AllLegalPersonModule,
    SelectedLegalPersonModule,
  ],
  providers: [
    ExtraDataBase,
    WorkflowStatusService,
    CreatePresenter,
    WorkflowStatusDataService,
    TechLowTypeService,
    AllLegalPersonService,
    SelectedLegalPersonService,
  ],
};
