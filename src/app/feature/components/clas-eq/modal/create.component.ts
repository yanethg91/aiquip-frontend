import { Component, OnDestroy, OnInit } from '@angular/core';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { SnackBarMessageEnum } from '@shared/enums/snack-bar-message.enum copy';
import { ClassifierCreateDto } from '../class/classifier-create.dto.class';
import { ModalComponent } from '../class/modal.class';
import { MODAL_DEPENDENCIES } from './modal.dependencis';
import { debounceTime } from 'rxjs/operators';

@Component({
  selector: 'ai-classifier-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss'],
  standalone: true,
  providers: MODAL_DEPENDENCIES.providers,
  imports: MODAL_DEPENDENCIES.imports,
})
// implements OnInit
export class CreateComponent
  extends ModalComponent<CreateComponent>
  implements OnInit, OnDestroy
{
  readonly type: CrudDialogTypeEnum = CrudDialogTypeEnum.CREATE;
  d: any;

  ngOnInit(): void {
    this.formPresenter.controls['brand']?.valueChanges
      .pipe(debounceTime(300))
      .subscribe(() => {
        console.log(
          'Marca seleccionada: ',
          this.formPresenter.controls['brand'].value.id,
        );
        if (this.formPresenter.controls['brand'].value.id !== undefined) {
          this.formPresenter.loadModelsByBrand();
        }
      });

    this.subscribeToCodeChangers();
  }

  ngOnDestroy(): void {
    this.$unsub.next();
    this.$unsub.complete();
  }

  protected submit(): void {
    let create: ClassifierCreateDto = new ClassifierCreateDto();

    create = {
      ...this.formPresenter.classifierDataForm,
      country: (this.formPresenter.classifierDataForm.country as any)['id'],
      equipmentType: (
        this.formPresenter.classifierDataForm.equipmentType as any
      )['id'],
      machineryType: (
        this.formPresenter.classifierDataForm.machineryType as any
      )['id'],
      brand: (this.formPresenter.classifierDataForm.brand as any)['id'],
      model: (this.formPresenter.classifierDataForm.model as any)['id'],
    };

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
