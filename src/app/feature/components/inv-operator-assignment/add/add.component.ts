import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { InvOperatorAssignmentService } from '../inv-operator-assignment.service';
import { CreateDialogData } from '@shared/interfaces/create-dialog-data.interface';
import { TitleComponent } from '@shared/components/title/title.component';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { ICreateFormInvOperatorAssignment } from '../interfaces/inv-operator-assignment-create-form.interface';
import { IInvOperatorAssignmentCreate } from '../interfaces/inv-operator-assignment-create.interface';
import { IInvOperatorAssignmentUpdate } from '../interfaces/inv-operator-assignment-update.interface';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';

@Component({
  selector: 'ai-inv-operator-assignment-modal',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss'],
  standalone: true,
  providers: [InvOperatorAssignmentService],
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
  createForm = new FormGroup<ICreateFormInvOperatorAssignment>({
    entityCode: new FormControl<string>('', { nonNullable: true }),
    operatorName: new FormControl<string>('', { nonNullable: true }),
    laborFile: new FormControl<string | null>(null),
    fromDate: new FormControl<Date>(null!, { nonNullable: true }),
    toDate: new FormControl<Date | null>(null),
  });

  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;


  get entityCode() {
    return this.createForm.controls['entityCode'];
  }

  get operatorName() {
    return this.createForm.controls['operatorName'];
  }

  get laborFile() {
    return this.createForm.controls['laborFile'];
  }

  get fromDate() {
    return this.createForm.controls['fromDate'];
  }

  get toDate() {
    return this.createForm.controls['toDate'];
  }

  constructor(
    private service: InvOperatorAssignmentService,
    public dialogRef: MatDialogRef<AddComponent>,
    private snackBarService: SnackBarService,
    @Inject(MAT_DIALOG_DATA) public data: CreateDialogData,
  ) {
    if (this.data.createType === CrudDialogTypeEnum.EDIT && this.data.obj) {
      this.createForm.setValue({
        entityCode: this.data.obj.entityCode,
        operatorName: this.data.obj.operatorName,
        laborFile: this.data.obj.laborFile,
        fromDate: this.data.obj.fromDate,
        toDate: this.data.obj.toDate,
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
      this.service.createInvOperatorAssignment(
        this.createForm.getRawValue() as IInvOperatorAssignmentCreate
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
      this.service.updateInvOperatorAssignment({
        id: this.data.obj.id,
        ...this.createForm.getRawValue(),
      } as IInvOperatorAssignmentUpdate).subscribe({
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
