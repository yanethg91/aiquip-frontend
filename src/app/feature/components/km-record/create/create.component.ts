import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { KmRecordService } from '../km-record.service';
import { CreateDialogData } from '@shared/interfaces/create-dialog-data.interface';
import { TitleComponent } from '@shared/components/title/title.component';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { ICreateFormKmRecord } from '../interfaces/km-record-create-form.interface';
import { IKmRecordCreate } from '../interfaces/km-record-create.interface';
import { IKmRecordUpdate } from '../interfaces/km-record-update.interface';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';

@Component({
  selector: 'ai-km-record-modal',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.scss'],
  standalone: true,
  providers: [KmRecordService],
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
  createForm = new FormGroup<ICreateFormKmRecord>({
    equipmentId: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    date: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^\d{4}-\d{2}-\d{2}$/)],
    }),
    kmDia: new FormControl<number>(0, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(0)],
    }),
    tripCount: new FormControl<number | null>(null, { validators: [Validators.min(0)] }),
    capacityTons: new FormControl<number | null>(null, { validators: [Validators.min(0)] }),
    notes: new FormControl<string | null>(null),
  });

  /** RF-EXP-12: acumulado mensual del equipo (solo lectura, recalculado). */
  kmAcumuladoMes: number | null = null;
  diasRegistrados: number | null = null;

  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;

  constructor(
    private service: KmRecordService,
    public dialogRef: MatDialogRef<CreateComponent>,
    private snackBarService: SnackBarService,
    @Inject(MAT_DIALOG_DATA) public data: CreateDialogData,
  ) {
    if (this.data.createType === CrudDialogTypeEnum.EDIT && this.data.obj) {
      this.createForm.setValue({
        equipmentId: this.data.obj.equipmentId,
        date: this.data.obj.date,
        kmDia: this.data.obj.kmDia,
        tripCount: this.data.obj.tripCount ?? null,
        capacityTons: this.data.obj.capacityTons ?? null,
        notes: this.data.obj.notes ?? null,
      });
      this.refreshAcumulado();
    }
    this.createForm.controls['equipmentId'].valueChanges.subscribe(() => this.refreshAcumulado());
    this.createForm.controls['date'].valueChanges.subscribe(() => this.refreshAcumulado());
  }

  /** Consulta el acumulado del mes cuando hay equipo y fecha válidos (solo lectura). */
  refreshAcumulado(): void {
    const equipmentId = this.createForm.controls['equipmentId'].value;
    const date = this.createForm.controls['date'].value;
    if (!equipmentId || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      this.kmAcumuladoMes = null;
      this.diasRegistrados = null;
      return;
    }
    const year = date.slice(0, 4);
    const month = String(parseInt(date.slice(5, 7), 10));
    this.service.kmAcumuladoMes(equipmentId, year, month).subscribe({
      next: (acc) => {
        this.kmAcumuladoMes = acc?.kmAcumuladoMes ?? 0;
        this.diasRegistrados = acc?.diasRegistrados ?? 0;
      },
      error: () => {
        this.kmAcumuladoMes = null;
        this.diasRegistrados = null;
      },
    });
  }

  get equipmentId() {
    return this.createForm.controls['equipmentId'];
  }

  get date() {
    return this.createForm.controls['date'];
  }

  get kmDia() {
    return this.createForm.controls['kmDia'];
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
    const value = this.createForm.getRawValue();
    if (this.data.createType === CrudDialogTypeEnum.CREATE) {
      const payload: IKmRecordCreate = {
        equipmentId: value.equipmentId,
        date: value.date,
        kmDia: value.kmDia,
        tripCount: value.tripCount ?? undefined,
        capacityTons: value.capacityTons ?? undefined,
        notes: value.notes ?? undefined,
      };
      this.service.createKmRecord(payload).subscribe({
        next: () => {
          this.snackBarService?.openSnackBar(GlobalFormInputsMessage.CREATE_SUCCESSFUL);
          this.dialogRef.close(true);
        },
        error: () => {
          this.snackBarService?.openSnackBar(GlobalFormInputsMessage.CREATE_ERROR, 'error');
        },
      });
    } else {
      const payload: IKmRecordUpdate = {
        id: this.data.obj.id,
        equipmentId: value.equipmentId,
        date: value.date,
        kmDia: value.kmDia,
        tripCount: value.tripCount ?? undefined,
        capacityTons: value.capacityTons ?? undefined,
        notes: value.notes ?? undefined,
      };
      this.service.updateKmRecord(payload).subscribe({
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
