import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { Component, OnInit } from '@angular/core';
import { ModalComponent } from '../class/modal.class';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';
import { MODAL_DEPENDENCIES } from './modal.dependencis';
import { InventaryEquipmentCreateDto } from '../class/inventary-equipment-create.dto';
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
export class CreateComponent
  extends ModalComponent<CreateComponent>
  implements OnInit
{
  // Mensajes para los inputs
  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;
  inputRequeried = GlobalFormInputsMessage.INPUT_REQUIERED;
  nameMsg = GlobalFormInputsMessage.INPUT_BRAND;

  readonly type: CrudDialogTypeEnum = CrudDialogTypeEnum.CREATE;
  d: any;
  ngOnInit(): void {
    console.log('sdfsdf');
  }

  protected submit(): void {
    let create: InventaryEquipmentCreateDto = new InventaryEquipmentCreateDto();

    create = {
      ...this.formPresenter.equipmentDataForm,
      classifier: (this.formPresenter.equipmentDataForm.classifier as any)[
        'id'
      ],
      province: (this.formPresenter.equipmentDataForm.province as any)['id'],
    };

    console.table(create);

    this.service.create(create).subscribe({
      next: () => {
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
