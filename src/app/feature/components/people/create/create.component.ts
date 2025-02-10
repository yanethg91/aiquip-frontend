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
        error: () => {
          this.snackBarService?.openSnackBar(
            GlobalFormInputsMessage.CREATE_ERROR,
            'error',
          );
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
          error: () => {
            this.snackBarService?.openSnackBar(
              GlobalFormInputsMessage.UPDATE_ERROR,
              'error',
            );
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
}
