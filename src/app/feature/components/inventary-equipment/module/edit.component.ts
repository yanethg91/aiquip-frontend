import { Component, OnInit, ViewChild } from '@angular/core';
import { MatStepper } from '@angular/material/stepper';
import { DataGridComponent } from '@shared/components/data-grid/component/data-grid.component';
import { AllowedOperation } from '@shared/components/data-grid/component/enum/paginate-operator.enum';
import { IPaginateDTO } from '@shared/components/data-grid/component/interface';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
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

  readonly type: CrudDialogTypeEnum = CrudDialogTypeEnum.EDIT;

  page: IPaginateDTO = {
    take: 1,
    select: [
      { key: 'equipment.province', alias: 'province' },
      { key: 'equipment.currentSituation', alias: 'currentSituation' },
      { key: 'equipment.technicalState', alias: 'technicalState' },
      { key: 'equipment.classifier', alias: 'classifier' },
      { key: 'equipment.legalPerson', alias: 'legalPerson' },
      { key: 'equipment.powerUom', alias: 'powerUom' },
      { key: 'equipment.uomWG', alias: 'uomWG' },
      { key: 'equipment.uomW', alias: 'uomW' },
      { key: 'equipment.uomPF', alias: 'uomPF' },
    ],
    orSearchFields: [
      {
        field: 'docMincon.id',
        operation: 'EQUALS' as AllowedOperation,
        values: [this.id],
      },
    ],
  };

  get id(): string {
    return this.data.id ?? '';
  }

  ngOnInit(): void {
    console.log('dfgdfgdfg');
  }

  next() {
    this.stepper.next();
  }

  back() {
    this.stepper.previous();
  }

  chargeData(): Promise<void> {
    return new Promise((resolve) => {
      this.formPresenter.disable();
      this.service.findOneResource(this.page).subscribe((data) => {
        // arreglo = data;
        if (data) {
          const newData: IInventaryEquipment = {
            id: data.id,
            noInventary: data.noInventary,
            classifier: data.classifier,
            original: data.original,
            vin: data.vin,
            tuition: data.tuition,
            sNumber: data.sNumber,
            fundamental: data.fundamental,
            uomPF: data.uomPF,
            manofactureYear: data.manofactureYear,
            startUp: data.startUp,
            adqValue: data.adqValue,
            weigth: data.weigth,
            uomW: data.uomW,
            useLife: data.useLife,
            price: data.price,
            weigthG: data.weigthG,
            uomWG: data.uomWG,
            observation: data.observation,
            sNumberE: data.sNumberE,
            brandModelE: data.brandModelE,
            power: data.power,
            powerUom: data.powerUom,
            extent: data.extent,
            rin: data.rin,
            quantityT: data.quantityT,
            voltage: data.voltage,
            amperage: data.amperage,
            quantityB: data.quantityB,
            currentSituation: data.currentSituation,
            technicalState: data.technicalState,
            legalPerson: data.legalPerson,
            province: data.province,
          };
          this.formPresenter.fillData(newData);

          this.formPresenter.enable();
        }
      });
      resolve();
    });
  }

  protected submit(): void {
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
