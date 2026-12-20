import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { InvTransferService } from '../inv-transfer.service';
import { CreateDialogData } from '@shared/interfaces/create-dialog-data.interface';
import { TitleComponent } from '@shared/components/title/title.component';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { ICreateFormInvTransfer } from '../interfaces/inv-transfer-create-form.interface';
import { IInvTransferCreate } from '../interfaces/inv-transfer-create.interface';
import { IInvTransferUpdate } from '../interfaces/inv-transfer-update.interface';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';

@Component({
  selector: 'ai-inv-transfer-modal',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss'],
  standalone: true,
  providers: [InvTransferService],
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
  createForm = new FormGroup<ICreateFormInvTransfer>({
    entityCode: new FormControl<string>('', { nonNullable: true }),
    sigla: new FormControl<string>('', { nonNullable: true }),
    transferType: new FormControl<string>('', { nonNullable: true }),
    fromUeb: new FormControl<string | null>(null),
    toUeb: new FormControl<string | null>(null),
    fromCompany: new FormControl<string | null>(null),
    toCompany: new FormControl<string | null>(null),
  });

  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;


  get entityCode() {
    return this.createForm.controls['entityCode'];
  }

  get sigla() {
    return this.createForm.controls['sigla'];
  }

  get transferType() {
    return this.createForm.controls['transferType'];
  }

  get fromUeb() {
    return this.createForm.controls['fromUeb'];
  }

  get toUeb() {
    return this.createForm.controls['toUeb'];
  }

  get fromCompany() {
    return this.createForm.controls['fromCompany'];
  }

  get toCompany() {
    return this.createForm.controls['toCompany'];
  }

  constructor(
    private service: InvTransferService,
    public dialogRef: MatDialogRef<AddComponent>,
    private snackBarService: SnackBarService,
    @Inject(MAT_DIALOG_DATA) public data: CreateDialogData,
  ) {
    if (this.data.createType === CrudDialogTypeEnum.EDIT && this.data.obj) {
      this.createForm.setValue({
        entityCode: this.data.obj.entityCode,
        sigla: this.data.obj.sigla,
        transferType: this.data.obj.transferType,
        fromUeb: this.data.obj.fromUeb,
        toUeb: this.data.obj.toUeb,
        fromCompany: this.data.obj.fromCompany,
        toCompany: this.data.obj.toCompany,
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
      this.service.createInvTransfer(
        this.createForm.getRawValue() as IInvTransferCreate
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
      this.service.updateInvTransfer({
        id: this.data.obj.id,
        ...this.createForm.getRawValue(),
      } as IInvTransferUpdate).subscribe({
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
