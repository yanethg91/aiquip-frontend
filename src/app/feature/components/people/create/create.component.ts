import { ChangeDetectorRef, Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { FlexModule } from '@angular/flex-layout';
import { DragDropModule } from '@angular/cdk/drag-drop';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';

import { PeopleService } from '../people.service';

import { AiValidators } from '@shared/validators/ai-validators.class';
import { CreateDialogData } from '@shared/interfaces/create-dialog-data.interface';
import { TitleComponent } from '@shared/components/title/title.component';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { FormMaxLengthEnum } from '@shared/enums/form-max-length.enum';
import { MatSelectModule } from '@angular/material/select';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { AiDirectiveModule } from '@shared/directives/ai-directive.module';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';
import { ICreateFormPeople } from '@shared/interfaces/create-form-people.interface';
import { IPeople } from '@feature/components/people/interfaces/people.interface';
import {
  IPaginateDTO,
  IPaginateOutDTO,
} from '@shared/components/data-grid/component/interface';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'ai-technical-committees-modal',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.scss'],
  standalone: true,
  providers: [PeopleService],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatIconModule,
    FlexModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatDialogModule,
    DragDropModule,
    TitleComponent,
    MatSelectModule,
    AiDirectiveModule,
  ],
})
export class CreateComponent implements OnInit {
  createForm = new FormGroup<ICreateFormPeople>({
    name: new FormControl('', {
      validators: [
        Validators.required,
        Validators.maxLength(FormMaxLengthEnum.LARGE_SIZE),
        AiValidators.noInitialSpaceValidator,
      ],
    }),
    position: new FormControl('', {
      validators: [
        Validators.required,
        Validators.maxLength(FormMaxLengthEnum.LARGE_SIZE),
        AiValidators.noInitialSpaceValidator,
      ],
    }),
  });

  //People array
  people: IPeople[] = [];

  //DataValidate
  originalData: { name: string; position: string } | null = null;

  // Mensajes para los inputs
  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;

  constructor(
    private service: PeopleService,
    public dialogRef: MatDialogRef<CreateComponent>,
    private snackBarService: SnackBarService,
    @Inject(MAT_DIALOG_DATA)
    public data: CreateDialogData,
    private changeDetectorRef: ChangeDetectorRef,
  ) {
    if (this.data.createType === CrudDialogTypeEnum.EDIT) {
      this.originalData = {
        name: this.data.obj.name,
        position: this.data.obj.position,
      };
      this.createForm.setValue({
        name: this.data.obj.name,
        position: this.data.obj.position,
      });
    }

    // Cargar las personas existentes desde el servicio
    const page: IPaginateDTO = {}; // Configura tus parámetros de paginación según sea necesario
    this.service.getPeople(page).subscribe((data: IPaginateOutDTO<IPeople>) => {
      this.people = data.items;
    });
  }

  get name() {
    return this.createForm.value.name;
  }

  get labelTitle(): string {
    return getLabelCreateDialog(
      this.data?.createType ? this.data.createType : CrudDialogTypeEnum.CREATE,
    );
  }

  get labelCreate(): string {
    return getLabelCreateDialog(CrudDialogTypeEnum.CREATE);
  }

  ngOnInit(): void {
    this.createForm.valueChanges.subscribe(() => {
      // Forzar la actualización de la vista para que el botón se actualice
      this.changeDetectorRef.detectChanges();
    });
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  accept(): void {
    const name = this.createForm.controls['name'].value!;
    const position = this.createForm.controls['position'].value!;

    if (!this.validatePeople(name, position)) {
      this.snackBarService?.openSnackBar(
        'Ya existe una persona registrada con el mismo nombre y cargo.',
        'error',
      );
      return;
    }

    if (this.data.createType === CrudDialogTypeEnum.CREATE) {
      this.service.createPeople({ name, position }).subscribe({
        next: () => {
          this.snackBarService?.openSnackBar(
            GlobalFormInputsMessage.CREATE_SUCCESSFUL,
          );
          this.dialogRef.close(false);
        },
        error: (err: any) => {
          this.handleBackendError(err, 'create');
        },
      });
    } else {
      this.service
        .updatePeople({
          id: this.data.obj.id,
          name,
          position,
        })
        .subscribe({
          next: () => {
            this.snackBarService?.openSnackBar(
              GlobalFormInputsMessage.UPDATE_SUCCESSFUL,
            );
            this.dialogRef.close(false);
          },
          error: (err: any) => {
            this.handleBackendError(err, 'update');
          },
        });
    }
  }

  validatePeople(nombre: string, cargo: string): boolean {
    return !this.people.some(
      (person) => person.name === nombre && person.position === cargo,
    );
  }

  hasChanges(): boolean {
    if (!this.originalData) return true;
    const name = this.createForm.controls['name'].value!;
    const position = this.createForm.controls['position'].value!;
    return (
      name !== this.originalData.name || position !== this.originalData.position
    );
  }

  // Nuevo método para manejar errores del backend
  private handleBackendError(error: any, operation: string): void {
    console.log('Tipo de error:', typeof error); // Probablemente "string"
    console.log('Contenido del error:', error);

    // Como el error es directamente el string del mensaje
    if (
      typeof error === 'string' &&
      error.includes('ya se encuentra en la entidad')
    ) {
      this.snackBarService?.openSnackBar(error, 'error');
    }
    // Si viene como objeto con propiedad message
    else if (error?.message && typeof error.message === 'string') {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      this.snackBarService?.openSnackBar(error.message, 'error');
    }
    // Si viene como objeto con propiedad error (string)
    else if (error?.error && typeof error.error === 'string') {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      this.snackBarService?.openSnackBar(error.error, 'error');
    }
    // Para otros formatos inesperados
    else if (typeof error === 'object' && error !== null) {
      // Intentamos extraer el mensaje de diferentes propiedades
      const message = error.message || error.error || JSON.stringify(error);
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      this.snackBarService?.openSnackBar(message, 'error');
    }
    // Error genérico como último recurso
    else {
      const genericMessage =
        operation === 'create'
          ? GlobalFormInputsMessage.CREATE_ERROR
          : GlobalFormInputsMessage.UPDATE_ERROR;

      this.snackBarService?.openSnackBar(genericMessage, 'error');
    }

    console.log('Backend error: ', error);
  }
}
