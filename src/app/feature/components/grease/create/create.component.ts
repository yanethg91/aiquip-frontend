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
import { GreaseService } from '../grease.service';
import { TitleComponent } from '@shared/components/title/title.component';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { IGreaseType } from '../interfaces/grease-type.interface';
import { IGrease } from '../interfaces/grease.interface';

@Component({
  selector: 'ai-grease-modal',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.scss'],
  standalone: true,
  providers: [GreaseService],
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
    greaseTypeId: new FormControl('', {
      validators: [Validators.required],
    }),
    description: new FormControl(''),
    manufacturer: new FormControl(''),
    partNumber: new FormControl(''),
  });

  greaseTypes: IGreaseType[] = [];
  globalFormInputsMessage = GlobalFormInputsMessage;

  constructor(
    private service: GreaseService,
    public dialogRef: MatDialogRef<CreateComponent>,
    private snackBarService: SnackBarService,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {}

  ngOnInit(): void {
    this.service.getGreaseTypes().subscribe((types) => {
      this.greaseTypes = types;
    });

    if (this.data?.createType === CrudDialogTypeEnum.EDIT && this.data?.obj) {
      const obj = this.data.obj as IGrease;
      this.createForm.patchValue({
        name: obj.name,
        greaseTypeId: obj.greaseType?.id,
        description: obj.description || '',
        manufacturer: obj.manufacturer || '',
        partNumber: obj.partNumber || '',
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
        .createGrease({
          name: this.createForm.value.name!,
          greaseTypeId: this.createForm.value.greaseTypeId!,
          description: this.createForm.value.description || undefined,
          manufacturer: this.createForm.value.manufacturer || undefined,
          partNumber: this.createForm.value.partNumber || undefined,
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
        .updateGrease({
          id: this.data.obj.id,
          name: this.createForm.value.name || undefined,
          greaseTypeId: this.createForm.value.greaseTypeId || undefined,
          description: this.createForm.value.description || undefined,
          manufacturer: this.createForm.value.manufacturer || undefined,
          partNumber: this.createForm.value.partNumber || undefined,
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
