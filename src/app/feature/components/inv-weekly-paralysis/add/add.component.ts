import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { InvWeeklyParalysisService } from '../inv-weekly-paralysis.service';
import { CreateDialogData } from '@shared/interfaces/create-dialog-data.interface';
import { TitleComponent } from '@shared/components/title/title.component';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { ICreateFormInvWeeklyParalysis } from '../interfaces/inv-weekly-paralysis-create-form.interface';
import { IInvWeeklyParalysisCreate } from '../interfaces/inv-weekly-paralysis-create.interface';
import { IInvWeeklyParalysisUpdate } from '../interfaces/inv-weekly-paralysis-update.interface';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';

@Component({
  selector: 'ai-inv-weekly-paralysis-modal',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss'],
  standalone: true,
  providers: [InvWeeklyParalysisService],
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
  createForm = new FormGroup<ICreateFormInvWeeklyParalysis>({
    entityCode: new FormControl<string>('', { nonNullable: true }),
    typeCode: new FormControl<string>('', { nonNullable: true }),
    weekNumber: new FormControl<number>(0, { nonNullable: true }),
    year: new FormControl<string>('', { nonNullable: true }),
    totalInventory: new FormControl<number>(0, { nonNullable: true }),
    paralyzedInventory: new FormControl<number>(0, { nonNullable: true }),
    activePark: new FormControl<number>(0, { nonNullable: true }),
  });

  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;


  get entityCode() {
    return this.createForm.controls['entityCode'];
  }

  get typeCode() {
    return this.createForm.controls['typeCode'];
  }

  get weekNumber() {
    return this.createForm.controls['weekNumber'];
  }

  get year() {
    return this.createForm.controls['year'];
  }

  get totalInventory() {
    return this.createForm.controls['totalInventory'];
  }

  get paralyzedInventory() {
    return this.createForm.controls['paralyzedInventory'];
  }

  get activePark() {
    return this.createForm.controls['activePark'];
  }

  constructor(
    private service: InvWeeklyParalysisService,
    public dialogRef: MatDialogRef<AddComponent>,
    private snackBarService: SnackBarService,
    @Inject(MAT_DIALOG_DATA) public data: CreateDialogData,
  ) {
    if (this.data.createType === CrudDialogTypeEnum.EDIT && this.data.obj) {
      this.createForm.setValue({
        entityCode: this.data.obj.entityCode,
        typeCode: this.data.obj.typeCode,
        weekNumber: this.data.obj.weekNumber,
        year: this.data.obj.year,
        totalInventory: this.data.obj.totalInventory,
        paralyzedInventory: this.data.obj.paralyzedInventory,
        activePark: this.data.obj.activePark,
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
      this.service.createInvWeeklyParalysis(
        this.createForm.getRawValue() as IInvWeeklyParalysisCreate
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
      this.service.updateInvWeeklyParalysis({
        id: this.data.obj.id,
        ...this.createForm.getRawValue(),
      } as IInvWeeklyParalysisUpdate).subscribe({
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
