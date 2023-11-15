import { inject } from '@angular/core';
import { ModalPresenter } from '../modal/modal.presenter';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CreateDialogData } from '@shared/interfaces';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { EquipmentService } from '../equipment.service';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';

export abstract class ModalComponent<T> {
  public readonly formPresenter: ModalPresenter = inject(ModalPresenter);
  protected readonly data: CreateDialogData =
    inject<CreateDialogData>(MAT_DIALOG_DATA);

  protected readonly dialogRef: MatDialogRef<T> = inject(MatDialogRef<T>);

  protected readonly service: EquipmentService = inject(EquipmentService);

  protected readonly snackBarService: SnackBarService = inject(SnackBarService);

  abstract readonly type: CrudDialogTypeEnum;

  get labelTitle(): string {
    return getLabelCreateDialog(this.type);
  }

  accept(): void {
    // if (!this.formPresenter.valid) return;
    this.submit();
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  protected abstract submit(): void;
}
