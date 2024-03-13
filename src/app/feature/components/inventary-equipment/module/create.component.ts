import { Component, ViewChild } from '@angular/core';
import { MatStepper } from '@angular/material/stepper';
import { DataGridComponent } from '@shared/components/data-grid/component/data-grid.component';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';
import { InventaryEquipmentCreateDto } from '../class/inventary-equipment-create.dto';
import { ModalComponent } from '../class/modal.class';
import { IBatteryData } from '../interface/battery-data.interface';
import { IEngineData } from '../interface/engine-data.interface';
import { IWheelData } from '../interface/wheel-data.interface';
import { MODAL_DEPENDENCIES } from './modal.dependencis';

@Component({
  selector: 'ai-inventary-equipment-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss'],
  standalone: true,
  providers: MODAL_DEPENDENCIES.providers,
  imports: MODAL_DEPENDENCIES.imports,
})
export class CreateComponent extends ModalComponent<CreateComponent> {
  @ViewChild('stepper') stepper!: MatStepper;
  @ViewChild('tablaEngine') tablaEngine!: DataGridComponent<IEngineData>;
  @ViewChild('wheelTable') wheelTable!: DataGridComponent<IWheelData>;
  @ViewChild('batteryTable') batteryTable!: DataGridComponent<IBatteryData>;

  // Mensajes para los inputs
  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;
  inputRequeried = GlobalFormInputsMessage.INPUT_REQUIERED;
  nameMsg = GlobalFormInputsMessage.INPUT_BRAND;

  readonly type: CrudDialogTypeEnum = CrudDialogTypeEnum.CREATE;

  next() {
    this.currentStep++;
    if (this.stepper.selectedIndex == 0) {
      this.setPrimaryData();
    }
    this.stepper.next();
  }

  back() {
    this.currentStep--;
    this.stepper.previous();
  }

  protected submit(): void {
    let create: InventaryEquipmentCreateDto = new InventaryEquipmentCreateDto();

    create = {
      ...this.formPresenter.equipmentDataForm,
      classifier: (this.formPresenter.controls['classifier'] as any).value[
        'id'
      ],
      // province: this.formPresenter.equipmentDataForm.province,
      // uomPF: this.formPresenter.equipmentDataForm.uomPF,
      // uomW: this.formPresenter.equipmentDataForm.uomW as any,
      // currentSituation: this.formPresenter.equipmentDataForm.currentSituation,
      // technicalState: this.formPresenter.equipmentDataForm.technicalState,
    };

    this.service
      .create(
        create,
        this.wheelService.getAllData(),
        this.engineService.getAllData(),
        this.batteryService.getAllData(),
      )
      .subscribe({
        next: () => {
          console.log('created');
          this.dialogRef.close(true);
        },
        error: () => {
          this.snackBarService.openSnackBar(
            SnackBarMessageEnum.CREATE_ERROR,
            'error',
          );
        },
      });
  }
}
