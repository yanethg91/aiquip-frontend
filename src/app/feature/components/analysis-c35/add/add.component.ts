import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { AnalysisC35Service } from '../analysis-c35.service';
import { CreateDialogData } from '@shared/interfaces/create-dialog-data.interface';
import { TitleComponent } from '@shared/components/title/title.component';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { ICreateFormAnalysisC35 } from '../interfaces/analysis-c35-create-form.interface';
import { IAnalysisC35Create } from '../interfaces/analysis-c35-create.interface';
import { IAnalysisC35Update } from '../interfaces/analysis-c35-update.interface';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';

@Component({
  selector: 'ai-analysis-c35-modal',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss'],
  standalone: true,
  providers: [AnalysisC35Service],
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
  createForm = new FormGroup<ICreateFormAnalysisC35>({
    year: new FormControl<string>('', { nonNullable: true }),
    month: new FormControl<string>('', { nonNullable: true }),
    brigade: new FormControl<string>('', { nonNullable: true }),
    chargeableTimeByWork: new FormControl<any | null>(null),
    chargeableTimeByEquipment: new FormControl<any | null>(null),
    tariffApplied: new FormControl<number | null>(null),
    verticalBalancing: new FormControl<any | null>(null),
    horizontalBalancing: new FormControl<any | null>(null),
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

  get chargeableTimeByWork() {
    return this.createForm.controls['chargeableTimeByWork'];
  }

  get chargeableTimeByEquipment() {
    return this.createForm.controls['chargeableTimeByEquipment'];
  }

  get tariffApplied() {
    return this.createForm.controls['tariffApplied'];
  }

  get verticalBalancing() {
    return this.createForm.controls['verticalBalancing'];
  }

  get horizontalBalancing() {
    return this.createForm.controls['horizontalBalancing'];
  }

  constructor(
    private service: AnalysisC35Service,
    public dialogRef: MatDialogRef<AddComponent>,
    private snackBarService: SnackBarService,
    @Inject(MAT_DIALOG_DATA) public data: CreateDialogData,
  ) {
    if (this.data.createType === CrudDialogTypeEnum.EDIT && this.data.obj) {
      this.createForm.setValue({
        year: this.data.obj.year,
        month: this.data.obj.month,
        brigade: this.data.obj.brigade,
        chargeableTimeByWork: this.data.obj.chargeableTimeByWork,
        chargeableTimeByEquipment: this.data.obj.chargeableTimeByEquipment,
        tariffApplied: this.data.obj.tariffApplied,
        verticalBalancing: this.data.obj.verticalBalancing,
        horizontalBalancing: this.data.obj.horizontalBalancing,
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
      this.service.createAnalysisC35(
        this.createForm.getRawValue() as IAnalysisC35Create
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
      this.service.updateAnalysisC35({
        id: this.data.obj.id,
        ...this.createForm.getRawValue(),
      } as IAnalysisC35Update).subscribe({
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
