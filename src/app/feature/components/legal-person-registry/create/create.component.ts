import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { LegalPersonRegistryService } from '../legal-person-registry.service';
import { CreateDialogData } from '@shared/interfaces/create-dialog-data.interface';
import { TitleComponent } from '@shared/components/title/title.component';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { ICreateFormLegalPersonRegistry } from '@shared/interfaces/create-form-legal-person-registry.interface';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';

@Component({
  selector: 'ai-legal-person-registry-modal',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.scss'],
  standalone: true,
  providers: [LegalPersonRegistryService],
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
  createForm = new FormGroup<ICreateFormLegalPersonRegistry>({});

  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;

  constructor(
    private service: LegalPersonRegistryService,
    public dialogRef: MatDialogRef<CreateComponent>,
    private snackBarService: SnackBarService,
    @Inject(MAT_DIALOG_DATA) public data: CreateDialogData,
  ) {}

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
      this.service.createLegalPersonRegistry({}).subscribe({
        next: () => {
          this.snackBarService?.openSnackBar(GlobalFormInputsMessage.CREATE_SUCCESSFUL);
          this.dialogRef.close(false);
        },
        error: () => {
          this.snackBarService?.openSnackBar(GlobalFormInputsMessage.CREATE_ERROR, 'error');
        },
      });
    } else {
      this.service.updateLegalPersonRegistry({ id: this.data.obj.id }).subscribe({
        next: () => {
          this.snackBarService?.openSnackBar(GlobalFormInputsMessage.UPDATE_SUCCESSFUL);
          this.dialogRef.close(false);
        },
        error: () => {
          this.snackBarService?.openSnackBar(GlobalFormInputsMessage.UPDATE_ERROR, 'error');
        },
      });
    }
  }
}
