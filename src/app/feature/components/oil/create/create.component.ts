import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { FlexModule } from '@angular/flex-layout';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { OilService } from '../oil.service';
import { TitleComponent } from '@shared/components/title/title.component';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IOilType } from '../../oil-type/interface/oil-type.interface';
import {
  IOil,
  OilApplicationType,
  OIL_APPLICATION_TYPE_LABELS,
} from '../interfaces/oil.interface';

@Component({
  selector: 'ai-oil-modal',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.scss'],
  standalone: true,
  providers: [OilService],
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
    TitleComponent,
    MatSelectModule,
  ],
})
export class CreateComponent implements OnInit {
  createForm = new FormGroup({
    name: new FormControl('', {
      validators: [Validators.required, Validators.maxLength(150)],
    }),
    applicationType: new FormControl('', {
      validators: [Validators.required],
    }),
    oilTypeId: new FormControl('', {
      validators: [Validators.required],
    }),
    description: new FormControl(''),
    manufacturer: new FormControl(''),
    partNumber: new FormControl(''),
    viscosityGrade: new FormControl(''),
  });

  oilTypes: IOilType[] = [];
  applicationTypes = Object.values(OilApplicationType);
  applicationTypeLabels = OIL_APPLICATION_TYPE_LABELS;
  globalFormInputsMessage = GlobalFormInputsMessage;

  constructor(
    private service: OilService,
    public dialogRef: MatDialogRef<CreateComponent>,
    private snackBarService: SnackBarService,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {}

  ngOnInit(): void {
    this.service.getOilTypes().subscribe((types) => {
      this.oilTypes = types;
    });

    if (this.data?.createType === CrudDialogTypeEnum.EDIT && this.data?.obj) {
      const obj = this.data.obj as IOil;
      this.createForm.patchValue({
        name: obj.name,
        applicationType: obj.applicationType,
        oilTypeId: obj.oilType?.id,
        description: obj.description || '',
        manufacturer: obj.manufacturer || '',
        partNumber: obj.partNumber || '',
        viscosityGrade: obj.viscosityGrade || '',
      });
    }
  }

  get labelTitle(): string {
    return getLabelCreateDialog(
      this.data?.createType ?? CrudDialogTypeEnum.CREATE,
    );
  }


  cancel(): void {
    this.dialogRef.close(false);
  }

  accept(): void {
    if (this.data?.createType === CrudDialogTypeEnum.CREATE) {
      this.service
        .createOil({
          name: this.createForm.value.name!,
          applicationType: this.createForm.value.applicationType as OilApplicationType,
          oilTypeId: this.createForm.value.oilTypeId!,
          description: this.createForm.value.description || undefined,
          manufacturer: this.createForm.value.manufacturer || undefined,
          partNumber: this.createForm.value.partNumber || undefined,
          viscosityGrade: this.createForm.value.viscosityGrade || undefined,
        })
        .subscribe({
          next: () => {
            this.snackBarService?.openSnackBar(
              GlobalFormInputsMessage.CREATE_SUCCESSFUL,
            );
            this.dialogRef.close(true);
          },
          error: () => {
            this.snackBarService?.openSnackBar(
              GlobalFormInputsMessage.CREATE_ERROR,
              'error',
            );
          },
        });
    } else {
      this.service
        .updateOil({
          id: this.data.obj.id,
          name: this.createForm.value.name || undefined,
          applicationType: this.createForm.value
            .applicationType as OilApplicationType,
          oilTypeId: this.createForm.value.oilTypeId || undefined,
          description: this.createForm.value.description || undefined,
          manufacturer: this.createForm.value.manufacturer || undefined,
          partNumber: this.createForm.value.partNumber || undefined,
          viscosityGrade: this.createForm.value.viscosityGrade || undefined,
        })
        .subscribe({
          next: () => {
            this.snackBarService?.openSnackBar(
              GlobalFormInputsMessage.UPDATE_SUCCESSFUL,
            );
            this.dialogRef.close(true);
          },
          error: () => {
            this.snackBarService?.openSnackBar(
              GlobalFormInputsMessage.UPDATE_ERROR,
              'error',
            );
          },
        });
    }
  }
}
