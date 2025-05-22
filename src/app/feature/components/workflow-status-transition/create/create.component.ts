import { Component, OnInit } from '@angular/core';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';
import { MODAL_DEPENDENCIES } from '@feature/components/workflow-status-transition/create/create.dependencies';
import { ModalComponent } from '@feature/components/workflow-status-transition/class/modal.class';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { ITechLowType } from '@feature/components/workflow-status-transition/interfaces/workflow-status-transition.interface';

@Component({
  selector: 'ai-create',
  standalone: true,
  imports: MODAL_DEPENDENCIES.imports,
  providers: MODAL_DEPENDENCIES.providers,
  templateUrl: './create.component.html',
  styleUrl: './create.component.scss',
})
export class CreateComponent
  extends ModalComponent<CreateComponent>
  implements OnInit
{
  // Mensajes para los inputs
  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;
  inputRequired = GlobalFormInputsMessage.INPUT_REQUIERED;
  nameMsg = GlobalFormInputsMessage.INPUT_BRAND;

  readonly isCreate = true;

  readonly type: CrudDialogTypeEnum = CrudDialogTypeEnum.CREATE;

  ngOnInit(): void {
    setInterval(() => {
      console.log('Form valid:', this.formPresenter.valid);
      console.log('Form values:', this.formPresenter.value);
      console.log('Form errors:', this.formPresenter.errors);
    }, 10000);
  }

  removeTechLowTypeSelected(item: ITechLowType) {
    this.formPresenter.removeTechLowTypeItemFromSelection(item);
  }

  protected submit(): void {
    this.accept();
  }
}
