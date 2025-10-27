/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { DragDropModule } from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { FlexModule } from '@angular/flex-layout';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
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
import { debounceTime } from 'rxjs/operators';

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
  currentDepreciationId: string = '';
  previousRateToDepreciate: number = 0;

  constructor(
    private service: InvEqService,
    public dialogRef: MatDialogRef<ICreateFormDepreciation>,
    @Inject(MAT_DIALOG_DATA)
    public data: CreateDialogData,
    public depreciationService: DepreciationService,
  ) {
    console.log('Depreciación: ', data.obj.depreciation);
    if (data.obj.depreciation && data.obj.depreciation.length > 0) {
      this.currentDepreciationId = data.obj.depreciation[0].id;
      this.previousRateToDepreciate = data.obj.depreciation[0].rateDepreciation;
      this.previousAccumulatedDepreciation =
        data.obj.depreciation[0].accumulatedDepreciation;

      this.createForm = new FormGroup<ICreateFormDepreciation>({
        initialValue: new FormControl({
          value: data.obj.depreciation[0].initialValue,
          disabled: true,
        }),
        bookValue: new FormControl(data.obj.depreciation[0].bookValue, {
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
          ],
        }),
        rateToDepreciate: new FormControl(null, {
          validators: [
            Validators.required,
            Validators.maxLength(FormMaxLengthEnum.SMALL_SIZE),
          ],
        }),
        accumulatedDepreciation: new FormControl({
          value: null,
          disabled: true,
        }),
        residualValue: new FormControl(
          {
            value: null,
            disabled: true,
          },
          {
            validators: [
              Validators.required,
              Validators.maxLength(FormMaxLengthEnum.SMALL_SIZE),
            ],
          },
        ),
      });
    }
  }

  updateAccumulatedDepreciation() {
    //const rateToDepreciate: number = Number(this.rateToDepreciate) / 12 / 100;
    let rateToDepreciate: number = 0;
    if (this.previousRateToDepreciate !== 0) {
      if (Number(this.rateToDepreciate) !== this.previousRateToDepreciate) {
        rateToDepreciate = Number(this.rateToDepreciate) / 12 / 100;
      } else {
        rateToDepreciate = this.previousRateToDepreciate / 12 / 100;
      }
    } else {
      rateToDepreciate = Number(this.rateToDepreciate) / 12 / 100;
    }

    //const rateToDepreciate: number = Number(this.rateToDepreciate);
    const bookValue: number = Number(this.bookValue);
    if (!isNaN(rateToDepreciate) && !isNaN(bookValue)) {
      const previousDepreciation: number = this.previousAccumulatedDepreciation;
      const multiplication: number = bookValue * rateToDepreciate;
      const accumulatedDepreciation: number =
        previousDepreciation + multiplication;
      const residualValue: number =
        bookValue - accumulatedDepreciation > 0
          ? bookValue - accumulatedDepreciation
          : 0;
      this.createForm
        .get('accumulatedDepreciation')
        ?.setValue(accumulatedDepreciation);
      this.createForm.get('residualValue')?.setValue(residualValue);
    } else {
      this.createForm.get('accumulatedDepreciation')?.setValue('');
    }
  }

  ngOnInit(): void {
    this.initial = this.data.obj.initialValue;

    this.createForm
      .get('rateToDepreciate')
      ?.valueChanges.pipe(debounceTime(300))
      .subscribe(() => {
        this.updateAccumulatedDepreciation();
      });

    this.createForm
      .get('bookValue')
      ?.valueChanges.pipe(debounceTime(300))
      .subscribe(() => {
        console.log('Cambio de valor contable...');
        this.updateAccumulatedDepreciation();
      });

    // this.createForm.get('rateToDepreciate')?.valueChanges.subscribe(() => {
    //   this.updateAccumulatedDepreciation();
    // });
  }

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
    return Number(this.createForm.value.rateToDepreciate);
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
      Number(this.createForm.controls['rateToDepreciate'].value),
    );

    const depreciationCreateDto: DepreciationCreateDto =
      new DepreciationCreateDto({
        id: this.currentDepreciationId,
        initialValue: this.createForm.controls['initialValue'].value,
        bookValue: Number(this.createForm.controls['bookValue'].value),
        rateDepreciation: rateDepreciation,
        residualValue: Number(this.createForm.controls['residualValue'].value),
        accumulatedDepreciation: Number(
          this.createForm.controls['accumulatedDepreciation'].value,
        ),
        equipment: this.data.obj.id,
        equipmentId: this.data.obj.id,
      });
    console.log('Antes de enviar al servicio: ', depreciationCreateDto);
    if (this.currentDepreciationId == '') {
      this.depreciationService.create(depreciationCreateDto);
    } else {
      this.depreciationService.update(depreciationCreateDto);
    }

    this.dialogRef.close(false);
  }
}
