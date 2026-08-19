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
import { FuelService } from '../fuel.service';
import { TitleComponent } from '@shared/components/title/title.component';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IFuelType } from '../interfaces/fuel-type.interface';
import { IFuel } from '../interfaces/fuel.interface';

@Component({
  selector: 'ai-fuel-modal',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.scss'],
  standalone: true,
  providers: [FuelService],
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
    fuelTypeId: new FormControl('', {
      validators: [Validators.required],
    }),
    description: new FormControl(''),
    octaneRating: new FormControl(''),
  });

  fuelTypes: IFuelType[] = [];
  globalFormInputsMessage = GlobalFormInputsMessage;

  constructor(
    private service: FuelService,
    public dialogRef: MatDialogRef<CreateComponent>,
    private snackBarService: SnackBarService,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {}

  ngOnInit(): void {
    this.service.getFuelTypes().subscribe((types) => {
      this.fuelTypes = types;
    });

    if (this.data?.createType === CrudDialogTypeEnum.EDIT && this.data?.obj) {
      const obj = this.data.obj as IFuel;
      this.createForm.patchValue({
        name: obj.name,
        fuelTypeId: obj.fuelType?.id,
        description: obj.description || '',
        octaneRating: obj.octaneRating || '',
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
        .createFuel({
          name: this.createForm.value.name!,
          fuelTypeId: this.createForm.value.fuelTypeId!,
          description: this.createForm.value.description || undefined,
          octaneRating: this.createForm.value.octaneRating || undefined,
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
        .updateFuel({
          id: this.data.obj.id,
          name: this.createForm.value.name || undefined,
          fuelTypeId: this.createForm.value.fuelTypeId || undefined,
          description: this.createForm.value.description || undefined,
          octaneRating: this.createForm.value.octaneRating || undefined,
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
