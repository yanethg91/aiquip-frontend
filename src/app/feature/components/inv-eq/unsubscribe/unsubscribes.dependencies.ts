/* eslint-disable max-len */
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { FlexModule } from '@angular/flex-layout';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { MatRadioModule } from '@angular/material/radio';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatAutocompleteModule } from '@angular/material/autocomplete';

import { TitleComponent } from '@shared/components/title/title.component';
import { AiDirectiveModule } from '@shared/directives/ai-directive.module';
import { AutoCompleteModule } from '@shared/auto-complete/auto-complete.module';

import { LegalPersonService } from '@shared/services/legalPerson.service';
import { RequestsForTransfersDowngradesService } from '@feature/components/requests-for-downgrades/list-requests-for-transfers-downgrades/requests-for-transfers-downgrades.service';
import { RequestForDowngradeStatesService } from '@feature/components/requests-for-downgrades/request-for-downgrade-states/request-for-downgrade-states.service';
import { TransferDowngradeTypesService } from '@feature/components/transfer-downgrade-types/transfer-downgrade-types.service';
import { StructureService } from '@shared/services/structure.service';
import { MatDialogModule } from '@angular/material/dialog';

export const UNSUBSCRIBES_IMPORTS = [
  CommonModule, // Directivas comunes como *ngIf, *ngFor
  FormsModule, // Formularios de plantilla (template-driven)
  ReactiveFormsModule, // Formularios reactivos con FormControl/FormGroup
  MatIconModule, // Iconos de Material Design
  FlexModule, // Layout responsivo usando Angular Flex Layout
  MatCardModule, // Contenedor tipo tarjeta (card)
  MatButtonModule, // Botones estilizados
  MatInputModule, // Campos input con estilo Material
  MatDialogModule, // Diálogos modales y ventanas emergentes
  DragDropModule, // Funcionalidad de arrastrar y soltar (CDK)
  TitleComponent, // Componente personalizado para encabezados
  MatRadioModule, // Botones tipo radio
  MatCheckboxModule, // Casillas de verificación (checkboxes)
  MatDatepickerModule, // Selector de fechas
  MatSelectModule, // Select desplegable
  MatNativeDateModule, // Adaptador nativo de fechas para el datepicker
  AiDirectiveModule, // Módulo con directivas personalizadas reutilizables
  AutoCompleteModule, // Autocompletado personalizado (módulo propio)
  MatAutocompleteModule, // Autocompletado con Material
];

export const UNSUBSCRIBES_PROVIDERS = [
  LegalPersonService,
  RequestsForTransfersDowngradesService,
  RequestForDowngradeStatesService,
  TransferDowngradeTypesService,
  StructureService,
];
