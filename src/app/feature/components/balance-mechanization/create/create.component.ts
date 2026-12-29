import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormArray,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatTooltipModule } from '@angular/material/tooltip';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { BalanceMechanizationService } from '../balance-mechanization.service';
import { CreateDialogData } from '@shared/interfaces/create-dialog-data.interface';
import { TitleComponent } from '@shared/components/title/title.component';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';

interface MechanizationLineForm {
  actividad: FormControl<string>;
  utMecanizada: FormControl<number>;
  utManual: FormControl<number>;
  /** RF-BAL-12: valor mecanizado (pesos); opcional y admitiendo null. */
  valorMecanizado: FormControl<number | null>;
}

/**
 * RF-BAL-12: dialogo de informe de trabajos mecanizados por año/UEB con
 * líneas por actividad (UT mecanizadas y manuales).
 */
@Component({
  selector: 'ai-balance-mechanization-modal',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.scss'],
  standalone: true,
  providers: [BalanceMechanizationService],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatIconModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatTooltipModule,
    MatDialogModule,
    TitleComponent,
  ],
})
export class CreateComponent {
  year = new FormControl<string>(String(new Date().getFullYear()), {
    nonNullable: true,
    validators: [Validators.required, Validators.pattern(/^\d{4}$/)],
  });

  entityCode = new FormControl<string>('', { nonNullable: true });
  notes = new FormControl<string | null>(null);

  activities: FormArray<FormGroup<MechanizationLineForm>> = new FormArray<
    FormGroup<MechanizationLineForm>
  >([this.newLine()]);

  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;

  constructor(
    private service: BalanceMechanizationService,
    public dialogRef: MatDialogRef<CreateComponent>,
    private snackBarService: SnackBarService,
    @Inject(MAT_DIALOG_DATA) public data: CreateDialogData,
  ) {
    if (this.data.createType === CrudDialogTypeEnum.EDIT && this.data.obj) {
      this.year.setValue(this.data.obj.year);
      this.entityCode.setValue(this.data.obj.entityCode ?? '');
      this.notes.setValue(this.data.obj.notes ?? null);
      this.activities = new FormArray<FormGroup<MechanizationLineForm>>([]);
      const lines = this.data.obj.activities ?? [];
      if (!lines.length) this.activities.push(this.newLine());
      for (const l of lines) {
        const g = this.newLine();
        g.controls.actividad.setValue(l.actividad ?? '');
        g.controls.utMecanizada.setValue(Number(l.utMecanizada) || 0);
        g.controls.utManual.setValue(Number(l.utManual) || 0);
        g.controls.valorMecanizado.setValue(
          l.valorMecanizado === null || l.valorMecanizado === undefined
            ? null
            : Number(l.valorMecanizado),
        );
        this.activities.push(g);
      }
    }
  }

  newLine(): FormGroup<MechanizationLineForm> {
    return new FormGroup<MechanizationLineForm>({
      actividad: new FormControl<string>('', {
        nonNullable: true,
        validators: [Validators.required],
      }),
      utMecanizada: new FormControl<number>(0, {
        nonNullable: true,
        validators: [Validators.required, Validators.min(0)],
      }),
      utManual: new FormControl<number>(0, {
        nonNullable: true,
        validators: [Validators.required, Validators.min(0)],
      }),
      // RF-BAL-12: valor mecanizado en pesos, opcional (nullable) y ≥ 0.
      valorMecanizado: new FormControl<number | null>(null, {
        validators: [Validators.min(0)],
      }),
    });
  }

  addLine(): void {
    this.activities.push(this.newLine());
  }

  removeLine(index: number): void {
    if (this.activities.length > 1) this.activities.removeAt(index);
  }

  get yearCtrl() {
    return this.year;
  }

  get labelTitle(): string {
    return getLabelCreateDialog(
      this.data?.createType ? this.data.createType : CrudDialogTypeEnum.CREATE,
    );
  }

  get labelCreate(): string {
    return getLabelCreateDialog(CrudDialogTypeEnum.CREATE);
  }

  get valid(): boolean {
    return (
      this.year.valid && this.activities.valid && this.activities.length > 0
    );
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  accept(): void {
    if (!this.valid) return;
    // RF-BAL-12: el valor mecanizado solo se incluye en el payload cuando el
    // usuario lo introdujo (no se envía null porque el campo es opcional).
    const activities = this.activities.controls.map((g) => {
      const line: {
        actividad: string;
        utMecanizada: number;
        utManual: number;
        valorMecanizado?: number;
      } = {
        actividad: g.controls.actividad.value,
        utMecanizada: g.controls.utMecanizada.value,
        utManual: g.controls.utManual.value,
      };
      const valor = g.controls.valorMecanizado.value;
      if (
        valor !== null &&
        valor !== undefined &&
        String(valor).trim() !== ''
      ) {
        line.valorMecanizado = valor;
      }
      return line;
    });
    if (this.data.createType === CrudDialogTypeEnum.CREATE) {
      this.service
        .createBalanceMechanization({
          year: this.year.value,
          entityCode: this.entityCode.value || undefined,
          activities,
          notes: this.notes.value ?? undefined,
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
        .updateBalanceMechanization({
          id: this.data.obj.id,
          year: this.year.value,
          entityCode: this.entityCode.value || undefined,
          activities,
          notes: this.notes.value ?? undefined,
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
