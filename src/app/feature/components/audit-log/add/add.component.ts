import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { AuditLogService } from '../audit-log.service';
import { CreateDialogData } from '@shared/interfaces/create-dialog-data.interface';
import { TitleComponent } from '@shared/components/title/title.component';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { ICreateFormAuditLog } from '../interfaces/audit-log-create-form.interface';
import { IAuditLogCreate } from '../interfaces/audit-log-create.interface';
import { IAuditLogUpdate } from '../interfaces/audit-log-update.interface';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';

@Component({
  selector: 'ai-audit-log-modal',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss'],
  standalone: true,
  providers: [AuditLogService],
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
  createForm = new FormGroup<ICreateFormAuditLog>({
    entityCode: new FormControl<string>('', { nonNullable: true }),
    action: new FormControl<string>('', { nonNullable: true }),
    tableName: new FormControl<string>('', { nonNullable: true }),
    recordId: new FormControl<string>('', { nonNullable: true }),
    oldValues: new FormControl<any | null>(null),
    newValues: new FormControl<any | null>(null),
    userId: new FormControl<string>('', { nonNullable: true }),
    createdAt: new FormControl<Date>(null!, { nonNullable: true }),
  });

  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;


  get entityCode() {
    return this.createForm.controls['entityCode'];
  }

  get action() {
    return this.createForm.controls['action'];
  }

  get tableName() {
    return this.createForm.controls['tableName'];
  }

  get recordId() {
    return this.createForm.controls['recordId'];
  }

  get oldValues() {
    return this.createForm.controls['oldValues'];
  }

  get newValues() {
    return this.createForm.controls['newValues'];
  }

  get userId() {
    return this.createForm.controls['userId'];
  }

  get createdAt() {
    return this.createForm.controls['createdAt'];
  }

  constructor(
    private service: AuditLogService,
    public dialogRef: MatDialogRef<AddComponent>,
    private snackBarService: SnackBarService,
    @Inject(MAT_DIALOG_DATA) public data: CreateDialogData,
  ) {
    if (this.data.createType === CrudDialogTypeEnum.EDIT && this.data.obj) {
      this.createForm.setValue({
        entityCode: this.data.obj.entityCode,
        action: this.data.obj.action,
        tableName: this.data.obj.tableName,
        recordId: this.data.obj.recordId,
        oldValues: this.data.obj.oldValues,
        newValues: this.data.obj.newValues,
        userId: this.data.obj.userId,
        createdAt: this.data.obj.createdAt,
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
      this.service.createAuditLog(
        this.createForm.getRawValue() as IAuditLogCreate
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
      this.service.updateAuditLog({
        id: this.data.obj.id,
        ...this.createForm.getRawValue(),
      } as IAuditLogUpdate).subscribe({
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
