import { inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { DialogBasicComponent } from '@core/components/dialog-basic/dialog-basic.component';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { ClasEqService } from '@feature/components/clas-eq/clas-eq.service';
import { IClasEq } from '@feature/components/clas-eq/interface/clas-eq.interface';
import { ITypesMotor } from '@feature/components/types-motor/interfaces/types-motor.interface';
import { DataGridComponent } from '@shared/components/data-grid/component/data-grid.component';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { CreateDialogData } from '@shared/interfaces';
import { IUOM } from '@shared/interfaces/uom.interface';
import { AiValidators } from '@shared/validators/ai-validators.class';
import * as uuid from 'uuid';
import { BatteryDataService } from '../extra-data/battery-data.service';
import { EngineDataService } from '../extra-data/engine-data.service';
import { WheelDataService } from '../extra-data/wheel-data.service';
import { InventaryEquipmentService } from '../inventary-equipment.service';
import { ModalPresenter } from '../module/modal.presenter';

export abstract class ModalComponent<T> {
  public readonly formPresenter: ModalPresenter = inject(ModalPresenter);
  public currentStep = 0;

  // Messages

  formMessages = GlobalFormInputsMessage;

  // TableFormControl
  
  fuelFormGroup: FormGroup = new FormGroup({
    tankCapacity: new FormControl<string | undefined>(undefined, {
      validators: [Validators.required],
    }),
  });

  engineDataFormGroup: FormGroup = new FormGroup({
    engineType: new FormControl<ITypesMotor | undefined>(undefined, {
      validators: [AiValidators.isObjectValidator, Validators.required],
    }),
    serialNumber: new FormControl<string>('', {
      validators: [Validators.required, AiValidators.noInitialSpaceValidator],
    }),
    brandModel: new FormControl<string>('', {
      validators: [Validators.required, AiValidators.noInitialSpaceValidator],
    }),
    power: new FormControl<number | undefined>(undefined, {
      validators: [Validators.required, AiValidators.valueUnderZeroValidator],
    }),
    uomEngine: new FormControl<IUOM | undefined>(undefined, {
      validators: [AiValidators.isObjectValidator, Validators.required],
    }),
  });

  batteryDataFormGroup: FormGroup = new FormGroup({
    voltage: new FormControl<number | undefined>(undefined, {
      validators: [Validators.required, AiValidators.valueUnderZeroValidator],
    }),
    amperage: new FormControl<number | undefined>(undefined, {
      validators: [Validators.required, AiValidators.valueUnderZeroValidator],
    }),
    amountBattery: new FormControl<number | undefined>(undefined, {
      validators: [Validators.required, AiValidators.valueUnderZeroValidator],
    }),
  });

  wheelDataFormGroup: FormGroup = new FormGroup({
    measure: new FormControl<string>('', {
      validators: [Validators.required],
    }),
    rin: new FormControl<number | undefined>(undefined, {
      validators: [Validators.required],
    }),
    amount: new FormControl<number | undefined>(undefined, {
      validators: [Validators.required, AiValidators.valueUnderZeroValidator],
    }),
  });

  protected readonly data: CreateDialogData =
    inject<CreateDialogData>(MAT_DIALOG_DATA);

  protected readonly dialogRef: MatDialogRef<T> = inject(MatDialogRef<T>);

  protected readonly service: InventaryEquipmentService = inject(
    InventaryEquipmentService,
  );

  protected readonly equipmentClassService: ClasEqService =
    inject(ClasEqService);

  protected readonly snackBarService: SnackBarService = inject(SnackBarService);

  protected readonly wheelService: WheelDataService = inject(WheelDataService);

  protected readonly batteryService: BatteryDataService =
    inject(BatteryDataService);

  protected readonly engineService: EngineDataService =
    inject(EngineDataService);

  private readonly _dialog: MatDialog = inject(MatDialog);

  abstract readonly type: CrudDialogTypeEnum;

  get labelTitle(): string {
    return getLabelCreateDialog(this.type);
  }

  showEnable() {
    const obj: any = this.formPresenter.controls['classifier'].value;
    if (obj.serial) this.formPresenter.controls['sNumber']?.enable();
    if (obj.tuiton) this.formPresenter.controls['tuition']?.enable();
  }

  initFormSubscription() {
    const weigthValue = this.formPresenter.controls['weigth'].value;
    const weigthGValue = this.formPresenter.controls['weigthG'].value;

    this.enableOrDisableFormControl(
      this.checkIfNumberEmpty(weigthValue),
      'uomW',
    );

    this.enableOrDisableFormControl(
      this.checkIfNumberEmpty(weigthGValue),
      'uomWG',
    );

    this.formPresenter.controls['weigth'].valueChanges.subscribe((data) => {
      this.enableOrDisableFormControl(this.checkIfNumberEmpty(data), 'uomW');
    });
    this.formPresenter.controls['weigthG'].valueChanges.subscribe((data) => {
      this.enableOrDisableFormControl(this.checkIfNumberEmpty(data), 'uomWG');
    });
  }

  checkIfNumberEmpty(data: number | undefined) {
    return data === undefined || data === null || data.toString() === '';
  }

  enableOrDisableFormControl(enable: boolean, controlName: string) {
    if (enable) {
      this.formPresenter.controls[controlName].disable();
      this.formPresenter.controls[controlName].clearValidators();
    } else {
      this.formPresenter.controls[controlName].enable();
      this.formPresenter.controls[controlName].setValidators([
        AiValidators.isObjectValidator,
        AiValidators.isAutoCompleteRequired,
      ]);
    }
  }

  disableStep() {
    if (
      this.currentStep == 0 &&
      this.formPresenter.controls['classifier'].value['brand'] == undefined
    ) {
      this.formPresenter.markAsUntouched();
      return true;
    }

    if (this.currentStep == 1 && !this.formPresenter.valid) {
      return true;
    }

    if (this.currentStep == 2) {
      return true;
    }

    return false;
  }

  open(dataGrid: DataGridComponent<any>): void {
    if (dataGrid) {
      dataGrid.paginator?.lastPage();
      dataGrid.showInputRowVisibility();
    }
  }

  close(dataGrid: DataGridComponent<any>): void {
    if (dataGrid) {
      dataGrid.paginator?.firstPage();
      dataGrid.hiddenInputRowVisibility();
    }
  }

  addElementToEngine(dataGrid: DataGridComponent<any>): void {
    this.engineService.addNewData({
      id: uuid.v4(),
      brandModel: this.engineDataFormGroup.controls['brandModel'].value,
      engineType: this.engineDataFormGroup.controls['engineType'].value,
      serialNumber: this.engineDataFormGroup.controls['serialNumber'].value,
      power: +this.engineDataFormGroup.controls['power'].value,
      uom: this.engineDataFormGroup.controls['uomEngine'].value,
    });
    this.engineDataFormGroup.reset();
    dataGrid.reloadData();
  }

  addElementToWheel(dataGrid: DataGridComponent<any>): void {
    this.wheelService.addNewData({
      id: uuid.v4(),
      amount: +this.wheelDataFormGroup.controls['amount'].value,
      measure: this.wheelDataFormGroup.controls['measure'].value,
      rin: +this.wheelDataFormGroup.controls['rin'].value,
    });
    this.wheelDataFormGroup.reset();
    dataGrid.reloadData();
  }

  addElementToBattery(dataGrid: DataGridComponent<any>): void {
    this.batteryService.addNewData({
      id: uuid.v4(),
      amount: +this.batteryDataFormGroup.controls['amountBattery'].value,
      amperage: +this.batteryDataFormGroup.controls['amperage'].value,
      voltage: +this.batteryDataFormGroup.controls['voltage'].value,
    });
    this.batteryDataFormGroup.reset();
    dataGrid.reloadData();
  }

  removeData(
    dataGrid: DataGridComponent<any>,
    id: string,
    type: 'wheel' | 'engine' | 'battery',
  ) {
    switch (type) {
      case 'wheel':
        this.wheelService.remove(id);
        break;
      case 'engine':
        this.engineService.remove(id);
        break;
      case 'battery':
        this.batteryService.remove(id);
        break;
    }
    dataGrid.reloadData();
  }

  setPrimaryData() {
    if (this.formPresenter.controls['classifier']) {
      if (!this.formPresenter.controls['classifier'].value['tuition']) {
        this.formPresenter.controls.tuition.disable();
        this.formPresenter.controls.tuition.clearValidators();
      } else {
        this.formPresenter.controls.tuition.enable();
        this.formPresenter.controls.tuition.setValidators([
          Validators.maxLength(7),
          Validators.required,
        ]);
      }

      if (!this.formPresenter.controls['classifier'].value['serial']) {
        this.formPresenter.controls.sNumber.disable();
      } else {
        this.formPresenter.controls.sNumber.enable();
        this.formPresenter.controls.sNumber.setValidators([
          Validators.maxLength(15),
          Validators.required,
        ]);
      }
    }
  }

  selectClassifier(row: IClasEq) {
    this._dialog
      .open(DialogBasicComponent, {
        data: {
          message: 'Está seguro que desea seleccionar este clasificador',
        },
      })
      .afterClosed()
      .subscribe((choice) => {
        if (choice) {
          this.formPresenter.controls['classifier'].setValue(row);
        }
      });
  }

  accept(): void {
    if (!this.formPresenter.valid || !this.fuelFormGroup.valid) return;
    this.submit();
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  protected abstract submit(): void;
}
