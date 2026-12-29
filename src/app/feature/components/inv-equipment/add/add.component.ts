import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { InvEquipmentService } from '../inv-equipment.service';
import { CreateDialogData } from '@shared/interfaces/create-dialog-data.interface';
import { TitleComponent } from '@shared/components/title/title.component';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { ICreateFormInvEquipment } from '../interfaces/inv-equipment-create-form.interface';
import { IInvEquipmentCreate } from '../interfaces/inv-equipment-create.interface';
import { IInvEquipmentUpdate } from '../interfaces/inv-equipment-update.interface';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';

@Component({
  selector: 'ai-inv-equipment-modal',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss'],
  standalone: true,
  providers: [InvEquipmentService],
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
  createForm = new FormGroup<ICreateFormInvEquipment>({
    entityCode: new FormControl<string>('', { nonNullable: true }),
    sigla: new FormControl<string>('', { nonNullable: true }),
    inventoryNumber: new FormControl<string>('', { nonNullable: true }),
    uaNumber: new FormControl<string | null>(null),
    serialNumber: new FormControl<string | null>(null),
    motorSerial: new FormControl<string | null>(null),
    chassisNumber: new FormControl<string | null>(null),
    gpsNumber: new FormControl<string | null>(null),
  });

  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;


  get entityCode() {
    return this.createForm.controls['entityCode'];
  }

  get sigla() {
    return this.createForm.controls['sigla'];
  }

  get inventoryNumber() {
    return this.createForm.controls['inventoryNumber'];
  }

  get uaNumber() {
    return this.createForm.controls['uaNumber'];
  }

  get serialNumber() {
    return this.createForm.controls['serialNumber'];
  }

  get motorSerial() {
    return this.createForm.controls['motorSerial'];
  }

  get chassisNumber() {
    return this.createForm.controls['chassisNumber'];
  }

  get gpsNumber() {
    return this.createForm.controls['gpsNumber'];
  }

  constructor(
    private service: InvEquipmentService,
    public dialogRef: MatDialogRef<AddComponent>,
    private snackBarService: SnackBarService,
    @Inject(MAT_DIALOG_DATA) public data: CreateDialogData,
  ) {
    if (this.data.createType === CrudDialogTypeEnum.EDIT && this.data.obj) {
      this.createForm.setValue({
        entityCode: this.data.obj.entityCode,
        sigla: this.data.obj.sigla,
        inventoryNumber: this.data.obj.inventoryNumber,
        uaNumber: this.data.obj.uaNumber,
        serialNumber: this.data.obj.serialNumber,
        motorSerial: this.data.obj.motorSerial,
        chassisNumber: this.data.obj.chassisNumber,
        gpsNumber: this.data.obj.gpsNumber,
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
      this.service.createInvEquipment(
        this.createForm.getRawValue() as IInvEquipmentCreate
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
      this.service.updateInvEquipment({
        id: this.data.obj.id,
        ...this.createForm.getRawValue(),
      } as IInvEquipmentUpdate).subscribe({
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
