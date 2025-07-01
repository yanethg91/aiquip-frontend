import {
  ChangeDetectorRef,
  Component,
  Inject,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';
import { MODAL_DEPENDENCIES } from '@feature/components/workflow-status-transition/create/create.dependencies';
import { ModalComponent } from '@feature/components/workflow-status-transition/class/modal.class';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { ITechLowType } from '@feature/components/workflow-status-transition/interfaces/workflow-status-transition.interface';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { CreateDialogData } from '@shared/interfaces';
import { Subject, takeUntil } from 'rxjs';
import { MatSelect } from '@angular/material/select';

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
  implements OnInit, OnDestroy
{
  @ViewChild('techLowTypeSelect') techLowTypeSelect: MatSelect | undefined;

  // Mensajes para los inputs
  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;
  inputRequired = GlobalFormInputsMessage.INPUT_REQUIERED;
  nameMsg = GlobalFormInputsMessage.INPUT_BRAND;

  readonly isCreate = true;

  private _destroy$ = new Subject<void>();

  private _alreadySelectedLegalPersons: string[] = [];

  constructor(
    @Inject(MAT_DIALOG_DATA)
    public override data: CreateDialogData,
    private cdr: ChangeDetectorRef,
  ) {
    super();
    if (this.data.createType === CrudDialogTypeEnum.EDIT && this.data.obj) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      this.formPresenter.pathFormWithData(this.data.obj);
      // Si ya hay datos cargados, actualizar selección
      if (this.formPresenter.techLowTypeItems.length > 0) {
        this.formPresenter.updateTechLowTypesSelection();
      }

      this.data.obj.legalPersons.map((e: any) => {
        this._alreadySelectedLegalPersons.push(e.id as string);
      });

      this.formPresenter.selectedLegalPersonService.addElements(
        this._alreadySelectedLegalPersons,
      );

      const id: string = this.data.obj.id;
      this.formPresenter.setTransitionId(id);
    }
  }

  get type(): CrudDialogTypeEnum {
    return this.data?.createType || CrudDialogTypeEnum.CREATE;
  }

  ngOnInit(): void {
    // setInterval(() => {
    //   console.log('Form valid:', this.formPresenter.valid);
    //   console.log('Form values:', this.formPresenter.value);
    //   console.log('Form errors:', this.formPresenter.errors);
    // }, 10000);

    this.formPresenter.techLowTypeItems$
      .pipe(takeUntil(this._destroy$))
      .subscribe((loaded) => {
        if (
          loaded &&
          this.type === CrudDialogTypeEnum.EDIT &&
          this.data.obj?.techLowTypes
        ) {
          setTimeout(() => {
            this.cdr.detectChanges();
          });
        }
      });

    this.formPresenter.selectionTechLowTypesUpdated$.subscribe(() => {
      this.updateSelectionView();
    });

    // Llamar después de un breve timeout para asegurar que la vista está lista
    setTimeout(() => {
      this.checkSelectionState();
      // Verificar nuevamente después de 1 segundo
      setTimeout(() => this.checkSelectionState(), 1000);
    });
  }

  ngOnDestroy() {
    this._destroy$.next();
    this._destroy$.complete();
  }

  updateSelectionView() {
    setTimeout(() => {
      if (this.techLowTypeSelect) {
        // Fuerza la actualización cerrando y abriendo el select
        this.techLowTypeSelect.close();
        setTimeout(() => this.techLowTypeSelect?.open(), 100);
      }
    });
  }

  checkSelectionState() {
    setTimeout(() => {
      console.log('--- Estado actual del control ---');
      console.log(
        'Valor del control:',
        this.formPresenter.get('techLowTypes')?.value,
      );
      console.log('Items disponibles:', this.formPresenter.techLowTypeItems);
      console.log(
        '¿Control touched?',
        this.formPresenter.get('techLowTypes')?.touched,
      );
      console.log(
        '¿Control dirty?',
        this.formPresenter.get('techLowTypes')?.dirty,
      );
    });
  }

  removeTechLowTypeSelected(item: ITechLowType) {
    this.formPresenter.removeTechLowTypeItemFromSelection(item);
  }

  protected submit(): void {
    this.formPresenter.submit(this.type);
  }
}
