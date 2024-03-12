import { inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { ClasEqService } from '@feature/components/clas-eq/clas-eq.service';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { CreateDialogData } from '@shared/interfaces';
import { EquipmentService } from '../equipment.service';
import { ModalPresenter } from '../modal/modal.presenter';

export abstract class ModalComponent<T> {
  public readonly formPresenter: ModalPresenter = inject(ModalPresenter);
  protected readonly data: CreateDialogData =
    inject<CreateDialogData>(MAT_DIALOG_DATA);

  protected readonly dialogRef: MatDialogRef<T> = inject(MatDialogRef<T>);

  protected readonly service: EquipmentService = inject(EquipmentService);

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
