import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { WorkOrderC32AService } from '../work-order-c32a.service';
import { CreateDialogData } from '@shared/interfaces/create-dialog-data.interface';
import { TitleComponent } from '@shared/components/title/title.component';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { ICreateFormWorkOrderC32A } from '../interfaces/work-order-c32a-create-form.interface';
import { IWorkOrderC32ACreate } from '../interfaces/work-order-c32a-create.interface';
import { IWorkOrderC32AUpdate } from '../interfaces/work-order-c32a-update.interface';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';

@Component({
  selector: 'ai-work-order-c32a-modal',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss'],
  standalone: true,
  providers: [WorkOrderC32AService],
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
  createForm = new FormGroup<ICreateFormWorkOrderC32A>({
    entityCode: new FormControl<string>('', { nonNullable: true }),
    year: new FormControl<string>('', { nonNullable: true }),
    month: new FormControl<string>('', { nonNullable: true }),
    brigade: new FormControl<string>('', { nonNullable: true }),
    // RF-EXP-12: km recorridos del dia y datos de transporte (>= 0)
    kmDia: new FormControl<number | null>(null, { validators: [Validators.min(0)] }),
    tripCount: new FormControl<number | null>(null, { validators: [Validators.min(0)] }),
    capacityTons: new FormControl<number | null>(null, { validators: [Validators.min(0)] }),
  });

  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;


  get entityCode() {
    return this.createForm.controls['entityCode'];
  }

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
    private service: WorkOrderC32AService,
    public dialogRef: MatDialogRef<AddComponent>,
    private snackBarService: SnackBarService,
    @Inject(MAT_DIALOG_DATA) public data: CreateDialogData,
  ) {
    if (this.data.createType === CrudDialogTypeEnum.EDIT && this.data.obj) {
      this.createForm.setValue({
        entityCode: this.data.obj.entityCode,
        year: this.data.obj.year,
        month: this.data.obj.month,
        brigade: this.data.obj.brigade,
        kmDia: this.data.obj.data?.kmDia ?? null,
        tripCount: this.data.obj.data?.tripCount ?? null,
        capacityTons: this.data.obj.data?.capacityTons ?? null,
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
      const { kmDia, tripCount, capacityTons, ...base } = this.createForm.getRawValue();
      const hasKm = kmDia != null || tripCount != null || capacityTons != null;
      this.service.createWorkOrderC32A(
        {
          ...base,
          ...(hasKm ? { data: { kmDia: kmDia ?? undefined, tripCount: tripCount ?? undefined, capacityTons: capacityTons ?? undefined } } : {}),
        } as IWorkOrderC32ACreate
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
      const { kmDia, tripCount, capacityTons, ...base2 } = this.createForm.getRawValue();
      const hasKm2 = kmDia != null || tripCount != null || capacityTons != null;
      this.service.updateWorkOrderC32A({
        id: this.data.obj.id,
        ...base2,
        ...(hasKm2 ? { data: { kmDia: kmDia ?? undefined, tripCount: tripCount ?? undefined, capacityTons: capacityTons ?? undefined } } : {}),
      } as IWorkOrderC32AUpdate).subscribe({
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
