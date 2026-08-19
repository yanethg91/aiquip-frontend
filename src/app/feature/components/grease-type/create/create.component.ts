import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { FlexModule } from '@angular/flex-layout';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { TitleComponent } from '@shared/components/title/title.component';
import { GreaseTypeService } from '../grease-type.service';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { CreateDialogData } from '@shared/interfaces/create-dialog-data.interface';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';

@Component({
  selector: 'ai-grease-type-create',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, FlexModule, MatButtonModule, MatInputModule, MatFormFieldModule, MatDialogModule, TitleComponent],
  templateUrl: './create.component.html',
  styleUrl: './create.component.scss',
  providers: [GreaseTypeService],
})
export class CreateComponent {
  form = new FormGroup({
    name: new FormControl('', { validators: [Validators.required, Validators.maxLength(100)] }),
    description: new FormControl(''),
  });

  constructor(
    private service: GreaseTypeService,
    public dialogRef: MatDialogRef<CreateComponent>,
    private snackBarService: SnackBarService,
    @Inject(MAT_DIALOG_DATA) public data: CreateDialogData,
  ) {
    if (this.data.createType === CrudDialogTypeEnum.EDIT) {
      this.form.setValue({ name: this.data.obj.name, description: this.data.obj.description || '' });
    }
  }

  get isEdit(): boolean { return this.data.createType === CrudDialogTypeEnum.EDIT; }
  get title(): string { return this.isEdit ? 'Editar Tipo de Grasa' : 'Nuevo Tipo de Grasa'; }

  cancel(): void { this.dialogRef.close(false); }

  accept(): void {
    if (this.form.invalid) return;
    const v = this.form.value;
    if (this.isEdit) {
      this.service.updateGreaseType({ id: this.data.obj.id, name: v.name!, description: v.description || undefined }).subscribe({
        next: () => { this.snackBarService?.openSnackBar(GlobalFormInputsMessage.UPDATE_SUCCESSFUL); this.dialogRef.close(true); },
        error: () => { this.snackBarService?.openSnackBar(GlobalFormInputsMessage.UPDATE_ERROR, 'error'); },
      });
    } else {
      this.service.createGreaseType({ name: v.name!, description: v.description || undefined }).subscribe({
        next: () => { this.snackBarService?.openSnackBar(GlobalFormInputsMessage.CREATE_SUCCESSFUL); this.dialogRef.close(true); },
        error: () => { this.snackBarService?.openSnackBar(GlobalFormInputsMessage.CREATE_ERROR, 'error'); },
      });
    }
  }
}
