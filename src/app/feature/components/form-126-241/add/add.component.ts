import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { Form126_241Service } from '../form-126-241.service';
import { CreateDialogData } from '@shared/interfaces/create-dialog-data.interface';
import { TitleComponent } from '@shared/components/title/title.component';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { ICreateFormForm126_241 } from '../interfaces/form-126-241-create-form.interface';
import { IForm126_241Create } from '../interfaces/form-126-241-create.interface';
import { IForm126_241Update } from '../interfaces/form-126-241-update.interface';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';

@Component({
  selector: 'ai-form-126-241-modal',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss'],
  standalone: true,
  providers: [Form126_241Service],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatIconModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatDialogModule,
    TitleComponent,
  ],
})
export class AddComponent {
  createForm = new FormGroup<ICreateFormForm126_241>({
    year: new FormControl<string>('', { nonNullable: true }),
    month: new FormControl<string>('', { nonNullable: true }),
    brigade: new FormControl<string>('', { nonNullable: true }),
  });

  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;


  get year() {
    return this.createForm.controls['year'];
  }

  get month() {
    return this.createForm.controls['month'];
  }

  get brigade() {
    return this.createForm.controls['brigade'];
  }

  constructor(
    private service: Form126_241Service,
    public dialogRef: MatDialogRef<AddComponent>,
    private snackBarService: SnackBarService,
    @Inject(MAT_DIALOG_DATA) public data: CreateDialogData,
  ) {
    if (this.data.createType === CrudDialogTypeEnum.EDIT && this.data.obj) {
      this.createForm.setValue({
        year: this.data.obj.year,
        month: this.data.obj.month,
        brigade: this.data.obj.brigade,
      });
    }
  }

  get labelTitle(): string {
    return getLabelCreateDialog(
      this.data?.createType ? this.data.createType : CrudDialogTypeEnum.CREATE,
    );
  }

  get labelCreate(): string {
    return getLabelCreateDialog(CrudDialogTypeEnum.CREATE);
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  accept(): void {
    if (this.data.createType === CrudDialogTypeEnum.CREATE) {
      this.service.createForm126_241(
        this.createForm.getRawValue() as IForm126_241Create
      ).subscribe({
        next: () => {
          this.snackBarService?.openSnackBar(GlobalFormInputsMessage.CREATE_SUCCESSFUL);
          this.dialogRef.close(true);
        },
        error: () => {
          this.snackBarService?.openSnackBar(GlobalFormInputsMessage.CREATE_ERROR, 'error');
        },
      });
    } else {
      this.service.updateForm126_241({
        id: this.data.obj.id,
        ...this.createForm.getRawValue(),
      } as IForm126_241Update).subscribe({
        next: () => {
          this.snackBarService?.openSnackBar(GlobalFormInputsMessage.UPDATE_SUCCESSFUL);
          this.dialogRef.close(true);
        },
        error: () => {
          this.snackBarService?.openSnackBar(GlobalFormInputsMessage.UPDATE_ERROR, 'error');
        },
      });
    }
  }
}
