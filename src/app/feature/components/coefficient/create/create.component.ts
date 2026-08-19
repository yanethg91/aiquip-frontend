import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { FlexModule } from '@angular/flex-layout';
import { MatButtonModule } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { TitleComponent } from '@shared/components/title/title.component';
import { CoefficientService } from '../coefficient.service';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { CreateDialogData } from '@shared/interfaces/create-dialog-data.interface';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import {
  CoefficientType,
  COEFFICIENT_TYPE_LABELS,
} from '../interface/coefficient.interface';

@Component({
  selector: 'ai-coefficient-create',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    FlexModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatSelectModule,
    MatOptionModule,
    MatDialogModule,
    TitleComponent,
  ],
  templateUrl: './create.component.html',
  styleUrl: './create.component.scss',
  providers: [CoefficientService],
})
export class CreateComponent {
  coefficientTypes = Object.values(CoefficientType);
  typeLabels = COEFFICIENT_TYPE_LABELS;

  form = new FormGroup({
    type: new FormControl<CoefficientType | null>(null, {
      validators: [Validators.required],
    }),
    name: new FormControl('', {
      validators: [Validators.required, Validators.maxLength(150)],
    }),
    value: new FormControl<number | null>(null, {
      validators: [Validators.required],
    }),
    description: new FormControl(''),
  });

  constructor(
    private service: CoefficientService,
    public dialogRef: MatDialogRef<CreateComponent>,
    private snackBarService: SnackBarService,
    @Inject(MAT_DIALOG_DATA) public data: CreateDialogData,
  ) {
    if (this.data.createType === CrudDialogTypeEnum.EDIT) {
      const obj = this.data.obj;
      this.form.setValue({
        type: obj.type,
        name: obj.name,
        value: obj.value,
        description: obj.description || '',
      });
    }
  }

  get isEdit(): boolean {
    return this.data.createType === CrudDialogTypeEnum.EDIT;
  }

  get title(): string {
    return this.isEdit ? 'Editar Coeficiente' : 'Nuevo Coeficiente';
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  accept(): void {
    if (this.form.invalid) return;

    const formValue = this.form.value;

    if (this.isEdit) {
      this.service
        .updateCoefficient({
          id: this.data.obj.id,
          type: formValue.type!,
          name: formValue.name!,
          value: formValue.value!,
          description: formValue.description || undefined,
        })
        .subscribe({
          next: () => {
            this.snackBarService?.openSnackBar(
              GlobalFormInputsMessage.UPDATE_SUCCESSFUL,
            );
            this.dialogRef.close(true);
          },
          error: () =>
            this.snackBarService?.openSnackBar(
              GlobalFormInputsMessage.UPDATE_ERROR,
              'error',
            ),
        });
    } else {
      this.service
        .createCoefficient({
          type: formValue.type!,
          name: formValue.name!,
          value: formValue.value!,
          description: formValue.description || undefined,
        })
        .subscribe({
          next: () => {
            this.snackBarService?.openSnackBar(
              GlobalFormInputsMessage.CREATE_SUCCESSFUL,
            );
            this.dialogRef.close(true);
          },
          error: () =>
            this.snackBarService?.openSnackBar(
              GlobalFormInputsMessage.CREATE_ERROR,
              'error',
            ),
        });
    }
  }
}
