import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { InvGpsLinkService } from '../inv-gps-link.service';
import { CreateDialogData } from '@shared/interfaces/create-dialog-data.interface';
import { TitleComponent } from '@shared/components/title/title.component';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { ICreateFormInvGpsLink } from '../interfaces/inv-gps-link-create-form.interface';
import { IInvGpsLinkCreate } from '../interfaces/inv-gps-link-create.interface';
import { IInvGpsLinkUpdate } from '../interfaces/inv-gps-link-update.interface';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';

@Component({
  selector: 'ai-inv-gps-link-modal',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.scss'],
  standalone: true,
  providers: [InvGpsLinkService],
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
export class CreateComponent {
  createForm = new FormGroup<ICreateFormInvGpsLink>({
    equipmentId: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    gpsNumber: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    dateFrom: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    dateTo: new FormControl<string | null>(null),
    notes: new FormControl<string | null>(null),
  });

  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;

  constructor(
    private service: InvGpsLinkService,
    public dialogRef: MatDialogRef<CreateComponent>,
    private snackBarService: SnackBarService,
    @Inject(MAT_DIALOG_DATA) public data: CreateDialogData,
  ) {
    if (this.data.createType === CrudDialogTypeEnum.EDIT && this.data.obj) {
      this.createForm.setValue({
        equipmentId: this.data.obj.equipmentId,
        gpsNumber: this.data.obj.gpsNumber,
        dateFrom: this.data.obj.dateFrom,
        dateTo: this.data.obj.dateTo ?? null,
        notes: this.data.obj.notes ?? null,
      });
    }
  }

  get equipmentId() {
    return this.createForm.controls['equipmentId'];
  }

  get gpsNumber() {
    return this.createForm.controls['gpsNumber'];
  }

  get dateFrom() {
    return this.createForm.controls['dateFrom'];
  }

  get dateTo() {
    return this.createForm.controls['dateTo'];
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
      const value = this.createForm.getRawValue();
      const payload: IInvGpsLinkCreate = {
        equipmentId: value.equipmentId,
        gpsNumber: value.gpsNumber,
        dateFrom: value.dateFrom,
        dateTo: value.dateTo ?? undefined,
        notes: value.notes ?? undefined,
      };
      this.service.createInvGpsLink(payload).subscribe({
        next: () => {
          this.snackBarService?.openSnackBar(GlobalFormInputsMessage.CREATE_SUCCESSFUL);
          this.dialogRef.close(true);
        },
        error: () => {
          this.snackBarService?.openSnackBar(GlobalFormInputsMessage.CREATE_ERROR, 'error');
        },
      });
    } else {
      const value = this.createForm.getRawValue();
      const payload: IInvGpsLinkUpdate = {
        id: this.data.obj.id,
        equipmentId: value.equipmentId,
        gpsNumber: value.gpsNumber,
        dateFrom: value.dateFrom,
        dateTo: value.dateTo ?? undefined,
        notes: value.notes ?? undefined,
      };
      this.service.updateInvGpsLink(payload).subscribe({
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
