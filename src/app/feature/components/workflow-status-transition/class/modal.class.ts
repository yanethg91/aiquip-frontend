import { CreatePresenter } from '@feature/components/workflow-status-transition/create/create.presenter';
import { inject } from '@angular/core';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { IWorkflowStatus } from '@feature/components/workflow-status/interfaces/workflow-status.interface';
import { AiValidators } from '@shared/validators/ai-validators.class';
import { CreateDialogData } from '@shared/interfaces';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { WorkflowStatusDataService } from '@feature/components/workflow-status-transition/extra-data/workflow-status-data.service';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { ITechLowType } from '@feature/components/workflow-status-transition/interfaces/workflow-status-transition.interface';

export abstract class ModalComponent<T> {
  public readonly formPresenter: CreatePresenter = inject(CreatePresenter);

  formMessages = GlobalFormInputsMessage;

  techLowTypeDataFormGroup: FormGroup = new FormGroup({
    techLowType: new FormControl<ITechLowType | undefined>(undefined, {
      validators: [AiValidators.isObjectValidator, Validators.required],
    }),
  });

  initialWorkflowStatusDataFormGroup: FormGroup = new FormGroup({
    initialWorkflowStatus: new FormControl<IWorkflowStatus | undefined>(
      undefined,
      {
        validators: [AiValidators.isObjectValidator, Validators.required],
      },
    ),
  });

  finalWorkflowStatusDataFormGroup: FormGroup = new FormGroup({
    finalWorkflowStatus: new FormControl<IWorkflowStatus | undefined>(
      undefined,
      {
        validators: [AiValidators.isObjectValidator, Validators.required],
      },
    ),
  });

  protected readonly data: CreateDialogData =
    inject<CreateDialogData>(MAT_DIALOG_DATA);

  protected readonly dialogRef: MatDialogRef<T> = inject(MatDialogRef<T>);

  protected readonly snackBarService: SnackBarService = inject(SnackBarService);

  protected readonly workflowDataService: WorkflowStatusDataService = inject(
    WorkflowStatusDataService,
  );

  abstract readonly type: CrudDialogTypeEnum;

  get labelTitle(): string {
    return getLabelCreateDialog(
      this.data?.createType ? this.data.createType : CrudDialogTypeEnum.CREATE,
    );
  }

  get labelCreate(): string {
    return getLabelCreateDialog(CrudDialogTypeEnum.CREATE);
  }

  accept(): void {
    if (!this.formPresenter.valid) return;
    this.submit();
    this.dialogRef.close(false);
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  protected abstract submit(): void;
}
