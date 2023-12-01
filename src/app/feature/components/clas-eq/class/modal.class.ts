import { inject } from '@angular/core';
import { ModalPresenter } from '../modal/modal.presenter';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { ClasEqService } from '../clas-eq.service';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CreateDialogData } from '@shared/interfaces';
import { Subject, takeUntil } from 'rxjs';

export abstract class ModalComponent<T> {
  codC = '0';
  codE = '0';
  codM = '0';
  codG = this.codC + this.codE + this.codM;
  $unsub: Subject<void> = new Subject<void>();

  public readonly formPresenter: ModalPresenter = inject(ModalPresenter);
  show = this.formPresenter.controls['equipmentType'].value.name;
  protected readonly service: ClasEqService = inject(ClasEqService);
  protected readonly snackBarService: SnackBarService = inject(SnackBarService);
  protected readonly dialogRef: MatDialogRef<T> = inject(MatDialogRef<T>);
  protected readonly data: CreateDialogData =
    inject<CreateDialogData>(MAT_DIALOG_DATA);

  abstract readonly type: CrudDialogTypeEnum;
  get labelTitle(): string {
    return getLabelCreateDialog(this.type);
  }

  changeCode() {
    this.codG = (this.codC ?? '0') + (this.codE ?? '0') + (this.codM ?? '0');
  }

  reloadFormCode() {
    this.changeCode();
    this.formPresenter.controls['code'].patchValue(this.codG);
  }

  subscribeToCodeChangers() {
    this.formPresenter.controls['country'].valueChanges
      .pipe(takeUntil(this.$unsub))
      .subscribe((data) => {
        this.codC = data.code;
        this.reloadFormCode();
      });

    this.formPresenter.controls['equipmentType'].valueChanges
      .pipe(takeUntil(this.$unsub))
      .subscribe((data) => {
        this.codE = data.code;
        this.reloadFormCode();
      });

    this.formPresenter.controls['machineryType'].valueChanges
      .pipe(takeUntil(this.$unsub))
      .subscribe((data) => {
        this.codM = data.name;
        this.reloadFormCode();
      });
  }

  // codeEquipmentType(): void {
  //   const obj: any = this.formPresenter.controls['equipmentType'].value;
  //   this.codE = obj.code;
  //   this.formPresenter.controls['code'].setValue(this.codG);
  // }
  //
  // codeCountry(): void {
  //   console.log('HERE')
  //   console.log(this.formPresenter.controls['country'].value)
  //   const obj: any = this.formPresenter.controls['country'].value;
  //   this.codC = obj.code;
  //   this.formPresenter.controls['code'].setValue(this.codG);
  // }
  //
  // codeModel(): void {
  //   const obj: any = this.formPresenter.controls['model'].value;
  //   this.codM = obj.code;
  //   this.formPresenter.controls['code'].setValue(this.codG);
  // }

  accept(): void {
    // if (!this.formPresenter.valid) return;
    this.submit();
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  protected abstract submit(): void;
}
