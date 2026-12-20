import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { ReportConfigService } from '../report-config.service';
import { CreateDialogData } from '@shared/interfaces/create-dialog-data.interface';
import { TitleComponent } from '@shared/components/title/title.component';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { ICreateFormReportConfig } from '../interfaces/report-config-create-form.interface';
import { IReportConfigCreate } from '../interfaces/report-config-create.interface';
import { IReportConfigUpdate } from '../interfaces/report-config-update.interface';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';

@Component({
  selector: 'ai-report-config-modal',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss'],
  standalone: true,
  providers: [ReportConfigService],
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
  createForm = new FormGroup<ICreateFormReportConfig>({
    entityCode: new FormControl<string>('', { nonNullable: true }),
    reportName: new FormControl<string>('', { nonNullable: true }),
    reportType: new FormControl<string>('', { nonNullable: true }),
    isActive: new FormControl<boolean>(null!, { nonNullable: true }),
  });

  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;


  get entityCode() {
    return this.createForm.controls['entityCode'];
  }

  get reportName() {
    return this.createForm.controls['reportName'];
  }

  get reportType() {
    return this.createForm.controls['reportType'];
  }

  get isActive() {
    return this.createForm.controls['isActive'];
  }

  constructor(
    private service: ReportConfigService,
    public dialogRef: MatDialogRef<AddComponent>,
    private snackBarService: SnackBarService,
    @Inject(MAT_DIALOG_DATA) public data: CreateDialogData,
  ) {
    if (this.data.createType === CrudDialogTypeEnum.EDIT && this.data.obj) {
      this.createForm.setValue({
        entityCode: this.data.obj.entityCode,
        reportName: this.data.obj.reportName,
        reportType: this.data.obj.reportType,
        isActive: this.data.obj.isActive,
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
      this.service.createReportConfig(
        this.createForm.getRawValue() as IReportConfigCreate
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
      this.service.updateReportConfig({
        id: this.data.obj.id,
        ...this.createForm.getRawValue(),
      } as IReportConfigUpdate).subscribe({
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
