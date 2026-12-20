import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { InvDecommissioningRequestService } from '../inv-decommissioning-request.service';
import { CreateDialogData } from '@shared/interfaces/create-dialog-data.interface';
import { TitleComponent } from '@shared/components/title/title.component';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { ICreateFormInvDecommissioningRequest } from '../interfaces/inv-decommissioning-request-create-form.interface';
import { IInvDecommissioningRequestCreate } from '../interfaces/inv-decommissioning-request-create.interface';
import { IInvDecommissioningRequestUpdate } from '../interfaces/inv-decommissioning-request-update.interface';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';

@Component({
  selector: 'ai-inv-decommissioning-request-modal',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss'],
  standalone: true,
  providers: [InvDecommissioningRequestService],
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
  createForm = new FormGroup<ICreateFormInvDecommissioningRequest>({
    entityCode: new FormControl<string>('', { nonNullable: true }),
    sigla: new FormControl<string>('', { nonNullable: true }),
    cause: new FormControl<string>('', { nonNullable: true }),
    components: new FormControl<string | null>(null),
    attachments: new FormControl<string | null>(null),
    status: new FormControl<string>('', { nonNullable: true }),
    requestDate: new FormControl<Date>(null!, { nonNullable: true }),
    approverName: new FormControl<string | null>(null),
    approvalDate: new FormControl<Date | null>(null),
  });

  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;


  get entityCode() {
    return this.createForm.controls['entityCode'];
  }

  get sigla() {
    return this.createForm.controls['sigla'];
  }

  get cause() {
    return this.createForm.controls['cause'];
  }

  get components() {
    return this.createForm.controls['components'];
  }

  get attachments() {
    return this.createForm.controls['attachments'];
  }

  get status() {
    return this.createForm.controls['status'];
  }

  get requestDate() {
    return this.createForm.controls['requestDate'];
  }

  get approverName() {
    return this.createForm.controls['approverName'];
  }

  get approvalDate() {
    return this.createForm.controls['approvalDate'];
  }

  constructor(
    private service: InvDecommissioningRequestService,
    public dialogRef: MatDialogRef<AddComponent>,
    private snackBarService: SnackBarService,
    @Inject(MAT_DIALOG_DATA) public data: CreateDialogData,
  ) {
    if (this.data.createType === CrudDialogTypeEnum.EDIT && this.data.obj) {
      this.createForm.setValue({
        entityCode: this.data.obj.entityCode,
        sigla: this.data.obj.sigla,
        cause: this.data.obj.cause,
        components: this.data.obj.components,
        attachments: this.data.obj.attachments,
        status: this.data.obj.status,
        requestDate: this.data.obj.requestDate,
        approverName: this.data.obj.approverName,
        approvalDate: this.data.obj.approvalDate,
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
      this.service.createInvDecommissioningRequest(
        this.createForm.getRawValue() as IInvDecommissioningRequestCreate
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
      this.service.updateInvDecommissioningRequest({
        id: this.data.obj.id,
        ...this.createForm.getRawValue(),
      } as IInvDecommissioningRequestUpdate).subscribe({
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
