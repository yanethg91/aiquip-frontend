import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { InvDecommissioningDocumentService } from '../inv-decommissioning-document.service';
import { CreateDialogData } from '@shared/interfaces/create-dialog-data.interface';
import { TitleComponent } from '@shared/components/title/title.component';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { ICreateFormInvDecommissioningDocument } from '../interfaces/inv-decommissioning-document-create-form.interface';
import { IInvDecommissioningDocumentCreate } from '../interfaces/inv-decommissioning-document-create.interface';
import { IInvDecommissioningDocumentUpdate } from '../interfaces/inv-decommissioning-document-update.interface';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';

@Component({
  selector: 'ai-inv-decommissioning-document-modal',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss'],
  standalone: true,
  providers: [InvDecommissioningDocumentService],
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
  createForm = new FormGroup<ICreateFormInvDecommissioningDocument>({
    entityCode: new FormControl<string>('', { nonNullable: true }),
    sigla: new FormControl<string>('', { nonNullable: true }),
    documentType: new FormControl<string>('', { nonNullable: true }),
    content: new FormControl<string | null>(null),
    documentDate: new FormControl<Date>(null!, { nonNullable: true }),
    filePath: new FormControl<string | null>(null),
  });

  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;


  get entityCode() {
    return this.createForm.controls['entityCode'];
  }

  get sigla() {
    return this.createForm.controls['sigla'];
  }

  get documentType() {
    return this.createForm.controls['documentType'];
  }

  get content() {
    return this.createForm.controls['content'];
  }

  get documentDate() {
    return this.createForm.controls['documentDate'];
  }

  get filePath() {
    return this.createForm.controls['filePath'];
  }

  constructor(
    private service: InvDecommissioningDocumentService,
    public dialogRef: MatDialogRef<AddComponent>,
    private snackBarService: SnackBarService,
    @Inject(MAT_DIALOG_DATA) public data: CreateDialogData,
  ) {
    if (this.data.createType === CrudDialogTypeEnum.EDIT && this.data.obj) {
      this.createForm.setValue({
        entityCode: this.data.obj.entityCode,
        sigla: this.data.obj.sigla,
        documentType: this.data.obj.documentType,
        content: this.data.obj.content,
        documentDate: this.data.obj.documentDate,
        filePath: this.data.obj.filePath,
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
      this.service.createInvDecommissioningDocument(
        this.createForm.getRawValue() as IInvDecommissioningDocumentCreate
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
      this.service.updateInvDecommissioningDocument({
        id: this.data.obj.id,
        ...this.createForm.getRawValue(),
      } as IInvDecommissioningDocumentUpdate).subscribe({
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
