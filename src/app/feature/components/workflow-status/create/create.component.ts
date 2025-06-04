import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ICreateFormWorkflowStatus } from '@shared/interfaces/create-form-workflow-status.interface';
import { FormMaxLengthEnum } from '@shared/enums/form-max-length.enum';
import { AiValidators } from '@shared/validators/ai-validators.class';
import { createDialogIdFn } from '@shared/functions';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';
import { WorkflowStatusService } from '@feature/components/workflow-status/workflow-status.service';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { CreateDialogData } from '@shared/interfaces';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { MatIconModule } from '@angular/material/icon';
import { FlexModule } from '@angular/flex-layout';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { TitleComponent } from '@shared/components/title/title.component';
import { MatSelectModule } from '@angular/material/select';
import { AiDirectiveModule } from '@shared/directives/ai-directive.module';
import { createFindOneResourceFnWorkflowStatus } from '@shared/functions/create-inject-workflow-status.function';

@Component({
  selector: 'ai-create',
  standalone: true,
  templateUrl: './create.component.html',
  styleUrl: './create.component.scss',
  providers: [WorkflowStatusService],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatIconModule,
    FlexModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatDialogModule,
    DragDropModule,
    TitleComponent,
    MatSelectModule,
    AiDirectiveModule,
  ],
})
export class CreateComponent {
  createForm = new FormGroup<ICreateFormWorkflowStatus>({
    name: new FormControl('', {
      validators: [
        Validators.required,
        Validators.maxLength(FormMaxLengthEnum.ALMOST_LONG_SIZE),
        AiValidators.noInitialSpaceValidator,
      ],
      asyncValidators: [
        AiValidators.uniqFieldAsyncValidator(
          'name',
          createFindOneResourceFnWorkflowStatus(WorkflowStatusService),
          createDialogIdFn(),
        ),
      ],
    }),
    typeId: new FormControl(0, {
      validators: [Validators.required],
      asyncValidators: [
        AiValidators.uniqFieldAsyncValidator(
          'typeId',
          createFindOneResourceFnWorkflowStatus(WorkflowStatusService),
          createDialogIdFn(),
        ),
      ],
    }),
  });

  // Mensajes para los inputs
  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;
  inputRequired = GlobalFormInputsMessage.INPUT_REQUIERED;
  nameMsg = GlobalFormInputsMessage.INPUT_BRAND;

  constructor(
    private service: WorkflowStatusService,
    public dialogRef: MatDialogRef<CreateComponent>,
    private snackBarService: SnackBarService,
    @Inject(MAT_DIALOG_DATA)
    public data: CreateDialogData,
  ) {
    if (this.data.createType === CrudDialogTypeEnum.EDIT) {
      this.createForm.setValue({
        name: this.data.obj.name,
        typeId: this.data.obj.typeId,
      });
    }
  }

  get name() {
    return this.createForm.value.name;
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
      console.log('Crear...');
      this.service
        .createWorkflowStatus({
          name: this.createForm.controls['name'].value!,
          typeId: this.createForm.controls['typeId'].value!,
        })
        .subscribe({
          next: () => {
            this.snackBarService?.openSnackBar(
              GlobalFormInputsMessage.CREATE_SUCCESSFUL,
            );
            this.dialogRef.close(false);
          },
          error: () => {
            this.snackBarService?.openSnackBar(
              GlobalFormInputsMessage.CREATE_ERROR,
              'error',
            );
          },
        });
    } else {
      console.log('Editar...');
      this.service
        .updateWorkflowStatus({
          id: this.data.obj.id,
          name: this.createForm.controls['name'].value!,
          typeId: this.createForm.controls['typeId'].value!,
        })
        .subscribe({
          next: () => {
            this.snackBarService?.openSnackBar(
              GlobalFormInputsMessage.UPDATE_SUCCESSFUL,
            );
            this.dialogRef.close(false);
          },
          error: () => {
            this.snackBarService?.openSnackBar(
              GlobalFormInputsMessage.UPDATE_ERROR,
              'error',
            );
          },
        });
    }
  }
}
