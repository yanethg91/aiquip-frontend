import { Component, OnInit } from '@angular/core';
import { MODAL_DEPENDENCIES } from './modal.dependencis';
import { IPaginateDTO } from '@shared/components/data-grid/component/interface';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { AllowedOperation } from '@shared/components/data-grid/component/enum/paginate-operator.enum';
import { ModalComponent } from '../class/modal.class';
import { IInventaryEquipment } from '../interface/inventary-equipment.interface';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';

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
  // Mensajes para los inputs
  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;
  inputRequeried = GlobalFormInputsMessage.INPUT_REQUIERED;
  nameMsg = GlobalFormInputsMessage.INPUT_BRAND;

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
    this.service
      .edit({
        id: this.id,
        ...this.formPresenter.equipmentDataForm,
        classifier: (this.formPresenter.equipmentDataForm.classifier as any)[
          'id'
        ],
        province: (this.formPresenter.equipmentDataForm.province as any)['id'],
      })
      .subscribe({
        next: () => {
          this.dialogRef.close(true);
        },
        error: () => {
          this.snackBarService.openSnackBar(
            SnackBarMessageEnum.UPDATE_ERROR,
            'error',
          );
        },
      });
  }
}
