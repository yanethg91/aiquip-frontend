import { inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CreateDialogData } from '@shared/interfaces';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { ClasEqService } from '@feature/components/clas-eq/clas-eq.service';
import { InventaryEquipmentService } from '../inventary-equipment.service';
import { ModalPresenter } from '../module/modal.presenter';

export abstract class ModalComponent<T> {
  public readonly formPresenter: ModalPresenter = inject(ModalPresenter);
  protected readonly data: CreateDialogData =
    inject<CreateDialogData>(MAT_DIALOG_DATA);

  protected readonly dialogRef: MatDialogRef<T> = inject(MatDialogRef<T>);

  protected readonly service: InventaryEquipmentService = inject(
    InventaryEquipmentService,
  );

  protected readonly equipmentClassService: ClasEqService =
    inject(ClasEqService);

  protected readonly snackBarService: SnackBarService = inject(SnackBarService);

  abstract readonly type: CrudDialogTypeEnum;

  get labelTitle(): string {
    return getLabelCreateDialog(this.type);
  }

  showEnable() {
    const obj: any = this.formPresenter.controls['classifier'].value;
    if (obj.serial) this.formPresenter.controls['sNumber']?.enable();
    if (obj.tuiton) this.formPresenter.controls['tuition']?.enable();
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
