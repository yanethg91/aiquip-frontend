import { DragDropModule } from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { FlexModule } from '@angular/flex-layout';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule, ValidationErrors,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { TitleComponent } from '@shared/components/title/title.component';
import { FormMaxLengthEnum } from '@shared/enums/form-max-length.enum';
import { AiValidators } from '@shared/validators/ai-validators.class';
import { InvEqService } from '../inv-eq.service';
import { CreateDialogData } from '@shared/interfaces';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { ICreateFormDepreciation } from '@shared/interfaces/create-form-inv-eq-depreciation';
import { MatGridList, MatGridTile } from '@angular/material/grid-list';
import { SharedModule } from '@shared/shared.module';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';
import { DepreciationService } from '@feature/components/inv-eq/depreciation/depreciation.service';
import { DepreciationCreateDto } from '@feature/components/inv-eq/depreciation/class/depreciation-create-dto';

@Component({
  selector: 'ai-depreciation',
  templateUrl: './depreciation.component.html',
  styleUrls: ['./depreciation.component.scss'],
  standalone: true,
  providers: [InvEqService],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatIconModule,
    FlexModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatDialogModule,
    DragDropModule,
    TitleComponent,
    MatSelectModule,
    MatFormFieldModule,
    MatGridList,
    MatGridTile,
    SharedModule,
  ],
})
export class DepreciationComponent implements OnInit {
  initial: number = 0;
  createForm!: FormGroup;

  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;

  previousAccumulatedDepreciation: number = 0;
  currentRateToDepreciate: number = 0;

  constructor(
    private service: InvEqService,
    public dialogRef: MatDialogRef<ICreateFormDepreciation>,
    @Inject(MAT_DIALOG_DATA)
    public data: CreateDialogData,
    public depreciationService: DepreciationService,
  ) {
    console.log('Depreciacion: ', data.obj.depreciation[0]);
    if (data.obj.depreciation && data.obj.depreciation.length > 0) {
      this.previousAccumulatedDepreciation =
        data.obj.depreciation[0].accumulatedDepreciation;

      this.createForm = new FormGroup<ICreateFormDepreciation>({
        initialValue: new FormControl({
          value: data.obj.initialValue,
          disabled: true,
        }),
        bookValue: new FormControl(data.obj.initialValue, {
          validators: [
            Validators.required,
            Validators.maxLength(FormMaxLengthEnum.SMALL_SIZE),
          ],
        }),
        rateToDepreciate: new FormControl(
          data.obj.depreciation[0].rateDepreciation,
          {
            validators: [
              Validators.required,
              Validators.maxLength(FormMaxLengthEnum.SMALL_SIZE),
            ],
          },
        ),
        accumulatedDepreciation: new FormControl({
          value: data.obj.depreciation[0].accumulatedDepreciation,
          disabled: true,
        }),
        residualValue: new FormControl({
          value: data.obj.depreciation[0].residualValue,
          disabled: true,
        }),
      });
    } else {
      console.log(data.obj);
      this.createForm = new FormGroup<ICreateFormDepreciation>({
        initialValue: new FormControl({
          value: data.obj.initialValue,
          disabled: true,
        }),
        bookValue: new FormControl(data.obj.initialValue, {
          validators: [
            Validators.required,
            Validators.maxLength(FormMaxLengthEnum.SMALL_SIZE),
            // eslint-disable-next-line @typescript-eslint/unbound-method
            this.validNumberFormat,
          ],
        }),
        rateToDepreciate: new FormControl(null, {
          validators: [
            Validators.required,
            Validators.maxLength(FormMaxLengthEnum.SMALL_SIZE),
            // eslint-disable-next-line @typescript-eslint/unbound-method
            this.validNumberFormat,
          ],
        }),
        accumulatedDepreciation: new FormControl({
          value: null,
          disabled: true,
        }),
        residualValue: new FormControl({
          value: null,
          disabled: true,
        }),
      });
    }
  }

  ngOnInit(): void {
    this.initial = this.data.obj.initialValue;

    this.createForm.get('rateToDepreciate')?.valueChanges.subscribe((value) => {
      this.currentRateToDepreciate = value;
      this.updateAccumulatedDepreciation();
    });
  }

  validNumberFormat(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    const regex: RegExp = /^[0-9]+(\.[0-9]{1,2})?$/;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    if (value && !regex.test(value)) {
      return { invalidNumberFormat: true };
    }
    return null;
  }

  updateAccumulatedDepreciation() {
    const rateToDepreciate: number = Number(
      (this.currentRateToDepreciate / 12).toFixed(4),
    );
    console.log('Tasa a depreciar: ', rateToDepreciate);
    const bookValue: number = Number(this.bookValue);
    if (!isNaN(rateToDepreciate) && !isNaN(bookValue)) {
      const accumulatedDepreciation: number = Number(
        (
          this.previousAccumulatedDepreciation +
          bookValue * rateToDepreciate
        ).toFixed(4),
      );
      this.createForm
        .get('accumulatedDepreciation')
        ?.setValue(accumulatedDepreciation);
      const residualValue: number = Number(
        (bookValue - accumulatedDepreciation).toFixed(4),
      );
      this.createForm.get('residualValue')?.setValue(residualValue);
    } else {
      this.createForm.get('accumulatedDepreciation')?.setValue('');
      this.createForm.get('residualValue')?.setValue('');
    }
  }

  // updateResidualValue() {
  //   const bookValue: number = Number(this.bookValue);
  //   const accumulatedDepreciation: number = Number(
  //     this.accumulatedDepreciation,
  //   );
  //   if (!isNaN(bookValue) && isNaN(accumulatedDepreciation)) {
  //     const residualValue: number = bookValue - accumulatedDepreciation;
  //     this.createForm.get('residualValue')?.setValue(residualValue);
  //   } else {
  //     this.createForm.get('residualValue')?.setValue('');
  //   }
  // }

  // onFocus() {
  //   const rateToDepreciate: number = this.rateToDepreciate;
  //   const bookValue = this.bookValue;
  //   const accumulatedDepreciation: number = bookValue * rateToDepreciate;
  //   this.createForm
  //     .get('accumulatedDepreciation')
  //     ?.setValue(accumulatedDepreciation);
  // }

  // eslint-disable-next-line @typescript-eslint/member-ordering
  get id() {
    return this.createForm.value.id;
  }

  // eslint-disable-next-line @typescript-eslint/member-ordering
  get initialValue() {
    return this.createForm.value.initialValue;
  }

  // eslint-disable-next-line @typescript-eslint/member-ordering
  get bookValue() {
    return this.createForm.value.bookValue;
  }

  // eslint-disable-next-line @typescript-eslint/member-ordering
  get rateToDepreciate() {
    return Number(this.createForm.value.rateToDepreciate) / 12;
  }

  // eslint-disable-next-line @typescript-eslint/member-ordering
  get accumulatedDepreciation() {
    return this.createForm.value.accumulatedDepreciation;
  }

  // eslint-disable-next-line @typescript-eslint/member-ordering
  get residualValue() {
    return this.createForm.value.residualValue;
  }

  // eslint-disable-next-line @typescript-eslint/member-ordering
  get labelTitle(): string {
    return getLabelCreateDialog(
      this.data?.createType ? this.data.createType : CrudDialogTypeEnum.CREATE,
    );
  }

  // eslint-disable-next-line @typescript-eslint/member-ordering
  get labelCreate(): string {
    return getLabelCreateDialog(CrudDialogTypeEnum.CREATE);
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  accept(): void {
    const rateDepreciation = Number(
      this.createForm.controls['rateToDepreciate'].value,
    );

    const depreciationCreateDto: DepreciationCreateDto =
      new DepreciationCreateDto({
        initialValue: this.createForm.controls['initialValue'].value,
        bookValue: this.createForm.controls['bookValue'].value,
        rateDepreciation: rateDepreciation,
        residualValue: Number(this.createForm.controls['residualValue'].value),
        accumulatedDepreciation: Number(
          this.createForm.controls['accumulatedDepreciation'].value,
        ),
        equipment: this.data.obj.id,
        equipmentId: this.data.obj.id,
      });
    console.log('Datos de la depreciacion: ', depreciationCreateDto);
    this.depreciationService.create(depreciationCreateDto);
    this.dialogRef.close(false);
  }
}
