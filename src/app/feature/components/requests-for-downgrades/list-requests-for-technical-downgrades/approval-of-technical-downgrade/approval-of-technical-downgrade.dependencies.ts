import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTooltipModule } from '@angular/material/tooltip';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { PeopleService } from '@feature/components/people/people.service';
import { AutoCompleteModule } from '@shared/auto-complete/auto-complete.module';

export const APPROVAL_OF_TECHNICAL_DOWNGRADE_IMPORTS = [
  CommonModule, // Directivas comunes como *ngIf, *ngFor
  FormsModule, // Formularios de plantilla (template-driven)
  ReactiveFormsModule, // Formularios reactivos con FormControl/FormGroup
  MatDialogModule, // Diálogos modales y ventanas emergentes
  MatButtonModule, // Botones estilizados
  MatInputModule, // Campos input con estilo Material
  AutoCompleteModule, // Autocompletado personalizado (módulo propio)
  MatAutocompleteModule, // Autocompletado con Material
  MatInputModule, // Campos input con estilo Material
  MatIconModule, //Iconos con estilo Material
  MatTooltipModule, //Tooltip de Material
];

export const APPROVAL_OF_TECHNICAL_DOWNGRADE_PROVIDERS = [
  PeopleService, //Servicio de personas y cargos
  SnackBarService, //Servicio de Barra de msg
];
