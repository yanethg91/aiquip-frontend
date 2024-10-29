import { Component, OnInit, ViewChild } from '@angular/core';
import { MatStepper } from '@angular/material/stepper';
import { DataGridComponent } from '@shared/components/data-grid/component/data-grid.component';
import { AllowedOperation } from '@shared/components/data-grid/component/enum/paginate-operator.enum';
import { IPaginateDTO } from '@shared/components/data-grid/component/interface';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';
import { ModalComponent } from '../class/modal.class';
import { IBatteryData } from '../interface/battery-data.interface';
import { IEngineData } from '../interface/engine-data.interface';
import { IInventaryEquipment } from '../interface/inventary-equipment.interface';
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
export class EditComponent
  extends ModalComponent<EditComponent>
  implements OnInit
{
  @ViewChild('stepper') stepper!: MatStepper;
  @ViewChild('tablaEngine') tablaEngine!: DataGridComponent<IEngineData>;
  @ViewChild('wheelTable') wheelTable!: DataGridComponent<IWheelData>;
  @ViewChild('batteryTable') batteryTable!: DataGridComponent<IBatteryData>;
  // Mensajes para los inputs
  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;
  inputRequeried = GlobalFormInputsMessage.INPUT_REQUIERED;
  nameMsg = GlobalFormInputsMessage.INPUT_BRAND;

  readonly type: CrudDialogTypeEnum = CrudDialogTypeEnum.EDIT;
  readonly isCreate = false;
  page: IPaginateDTO = {
    skip: 0,
    take: 1,
    orSearchFields: [
      {
        field: 'equipment.id',
        operation: 'EQUALS' as AllowedOperation,
        values: [this.id],
      },
    ],
  };

  get id(): string {
    return this.data.id ?? '';
  }

  ngOnInit(): void {
    this.chargeData();
    this.initFormSubscription();
  }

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

  chargeData(): Promise<void> {
    return new Promise((resolve) => {
      this.service
        .findAllPagination(
          this.page.skip,
          this.page.take,
          undefined,
          undefined,
          this.page.orSearchFields,
        )
        .subscribe((data) => {
          const equipmentData = data.items[0];
          if (equipmentData) {
            const newData: IInventaryEquipment = {
              id: equipmentData.id,
              noInventary: equipmentData.noInventary,
              classifier: equipmentData.classifier,
              original: equipmentData.original,
              vin: equipmentData.vin,
              tuition: equipmentData.tuition,
              sNumber: equipmentData.sNumber,
              fundamental: equipmentData.fundamental,
              uomPF: equipmentData.uomPF,
              manofactureYear: equipmentData.manofactureYear,
              startUp: equipmentData.startUp,
              adqValue: equipmentData.adqValue ?? 9909,
              weigth: equipmentData.weigth,
              uomW: equipmentData.uomW,
              useLife: equipmentData.useLife,
              price: equipmentData.price,
              weigthG: equipmentData.weigthG,
              uomWG: equipmentData.uomWG,
              initialValue: equipmentData.initialValue,
              observation: equipmentData.observation,
              brandModelE: equipmentData.brandModelE,
              currentSituation: equipmentData.currentSituation,
              technicalState: equipmentData.technicalState,
              legalPerson: equipmentData.legalPerson,
              province: equipmentData.province,
              equipmentBattery: equipmentData.equipmentBattery,
              equipmentEngine: equipmentData.equipmentEngine,
              equipmentWheel: equipmentData.equipmentWheel,
              // sNumberE: equipmentData.sNumberE,
              // power: equipmentData.power,
              // powerUom: equipmentData.powerUom,
              // extent: equipmentData.extent,
              // rin: equipmentData.rin,
              // quantityT: equipmentData.quantityT,
              // voltage: equipmentData.voltage,
              // amperage: equipmentData.amperage,
              // quantityB: equipmentData.quantityB,
            };

            console.log('Data a editar: ', equipmentData);
            this.formPresenter.fillData(newData);

            this.batteryService.filData(equipmentData.equipmentBattery ?? []);

            this.engineService.filData(equipmentData.equipmentEngine ?? []);

            this.wheelService.filData(equipmentData.equipmentWheel ?? []);

            this.tablaEngine.reloadData();
            this.wheelTable.reloadData();
            this.batteryTable.reloadData();
          }
        });
      resolve();
    });
  }

  protected submit(): void {
    this.service
      .edit(
        {
          id: this.id,
          ...this.formPresenter.equipmentDataForm,
          classifier: (this.formPresenter.controls['classifier'] as any).value[
            'id'
          ],
        },
        this.wheelService.getAllData(),
        this.engineService.getAllData(),
        this.batteryService.getAllData(),
      )
      .subscribe({
        next: () => {
          this.dialogRef.close(true);
          this.snackBarService.openSnackBar(
            SnackBarMessageEnum.UPDATE_SUCCESSFUL,
            'success',
          );
        },
        error: () => {
          this.snackBarService.openSnackBar(
            SnackBarMessageEnum.UPDATE_ERROR,
            'error',
          );
        },
      });
    // this.service
    //   .edit({
    //     id: this.id,
    //     ...this.formPresenter.equipmentDataForm,
    //   })
    //   .subscribe({
    //     next: () => {
    //       this.dialogRef.close(true);
    //     },
    //     error: () => {
    //       this.snackBarService.openSnackBar(
    //         SnackBarMessageEnum.UPDATE_ERROR,
    //         'error',
    //       );
    //     },
    //   });
  }
}
