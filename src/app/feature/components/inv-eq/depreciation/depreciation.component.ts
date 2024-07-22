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

  constructor(
    private service: InvEqService,
    public dialogRef: MatDialogRef<ICreateFormDepreciation>,
    @Inject(MAT_DIALOG_DATA)
    public data: CreateDialogData,
  ) {
    //console.log('Esta es la data:', data.obj.initialValue);
    console.log(data.obj.initialValue);
    this.createForm = new FormGroup<ICreateFormDepreciation>({
      id: new FormControl('', {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.SMALL_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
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
          AiValidators.noInitialSpaceValidator,
        ],
      }),
      accumulatedDepreciation: new FormControl(
        { value: null, disabled: true },
        {
          validators: [
            Validators.required,
            Validators.maxLength(FormMaxLengthEnum.SMALL_SIZE),
            AiValidators.noInitialSpaceValidator,
          ],
        },
      ),
      residualValue: new FormControl(null, {
        validators: [
          Validators.required,
          Validators.maxLength(FormMaxLengthEnum.SMALL_SIZE),
          AiValidators.noInitialSpaceValidator,
        ],
      }),
    });
  }

  ngOnInit(): void {
    console.log('Levanta el modal.');
    this.initial = this.data.obj.initialValue;
    console.log(this.initial);
  }

  get id() {
    return this.createForm.value.id;
  }

  get initialValue() {
    return this.createForm.value.initialValue;
  }

  get bookValue() {
    return this.createForm.value.bookValue;
  }

  get rateToDepreciate() {
    return this.createForm.value.rateToDepreciate;
  }

  get accumulatedDepreciation() {
    return this.createForm.value.accumulatedDepreciation;
  }

  get residualValue() {
    return this.createForm.value.residualValue;
  }

  get labelTitle(): string {
    return getLabelCreateDialog(
      this.data?.createType ? this.data.createType : CrudDialogTypeEnum.CREATE,
    );
  }

  get labelCreate(): string {
    return getLabelCreateDialog(CrudDialogTypeEnum.CREATE);
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  accept(): void {
    this.dialogRef.close(false);
  }
}
