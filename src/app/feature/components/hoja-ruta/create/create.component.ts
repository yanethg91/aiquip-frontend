import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { HojaRutaService } from '../hoja-ruta.service';
import { CreateDialogData } from '@shared/interfaces/create-dialog-data.interface';
import { TitleComponent } from '@shared/components/title/title.component';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { ICreateFormHojaRuta } from '../interfaces/hoja-ruta-create-form.interface';
import { IHojaRutaCreate } from '../interfaces/hoja-ruta-create.interface';
import { IHojaRutaUpdate } from '../interfaces/hoja-ruta-update.interface';
import { IHojaRutaFila } from '../interfaces/hoja-ruta.interface';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';

/** Fila editable de la hoja de ruta (versión mutable para ngModel). */
export interface IFilaEdit {
  descripcion?: string | null;
  viajes?: number | null;
  produccion?: number | null;
  kmRecorridos?: number | null;
  distTiro?: number | null;
  hrasProd?: number | null;
  tiempoEstacionado?: number | null;
  tiempoMovimiento?: number | null;
  tiempoLimpieza?: number | null;
}

/** RF-EXP-11: alta/edición de la Hoja de Ruta con vehículo y filas diarias. */
@Component({
  selector: 'ai-hoja-ruta-modal',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.scss'],
  standalone: true,
  providers: [HojaRutaService],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatIconModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatDialogModule,
    TitleComponent,
  ],
})
export class CreateComponent {
  createForm = new FormGroup<ICreateFormHojaRuta>({
    year: new FormControl<string>(String(new Date().getFullYear()), {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^\d{4}$/)],
    }),
    month: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^([1-9]|1[0-2])$/)],
    }),
    entityCode: new FormControl<string>('', { nonNullable: true }),
    brigade: new FormControl<string>('', { nonNullable: true }),
    vehiculoNumero: new FormControl<string>('', { nonNullable: true }),
    vehiculoTipo: new FormControl<string>('', { nonNullable: true }),
    vehiculoMarca: new FormControl<string>('', { nonNullable: true }),
    vehiculoChapa: new FormControl<string>('', { nonNullable: true }),
    vehiculoCapacidad: new FormControl<number | null>(null, { validators: [Validators.min(0)] }),
  });

  /** Filas diarias de la hoja de ruta (viajes, producción y tiempos). */
  filas: IFilaEdit[] = [this.filaVacia()];

  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;

  constructor(
    private service: HojaRutaService,
    public dialogRef: MatDialogRef<CreateComponent>,
    private snackBarService: SnackBarService,
    @Inject(MAT_DIALOG_DATA) public data: CreateDialogData,
  ) {
    if (this.data.createType === CrudDialogTypeEnum.EDIT && this.data.obj) {
      const o = this.data.obj;
      this.createForm.setValue({
        year: o.year ?? '',
        month: o.month != null ? String(o.month) : '',
        entityCode: o.entityCode ?? '',
        brigade: o.brigade ?? '',
        vehiculoNumero: o.vehiculo?.numero ?? '',
        vehiculoTipo: o.vehiculo?.tipo ?? '',
        vehiculoMarca: o.vehiculo?.marca ?? '',
        vehiculoChapa: o.vehiculo?.chapa ?? '',
        vehiculoCapacidad: o.vehiculo?.capacidad ?? null,
      });
      this.filas = (o.filas ?? []).map((f: IHojaRutaFila) => ({ ...f }));
      if (!this.filas.length) this.filas = [this.filaVacia()];
    }
  }

  filaVacia(): IFilaEdit {
    return {
      descripcion: '',
      viajes: null,
      produccion: null,
      kmRecorridos: null,
      distTiro: null,
      hrasProd: null,
      tiempoEstacionado: null,
      tiempoMovimiento: null,
      tiempoLimpieza: null,
    };
  }

  addFila(): void {
    this.filas.push(this.filaVacia());
  }

  removeFila(i: number): void {
    this.filas.splice(i, 1);
    if (!this.filas.length) this.filas = [this.filaVacia()];
  }

  get labelTitle(): string {
    return getLabelCreateDialog(
      this.data?.createType ? this.data.createType : CrudDialogTypeEnum.CREATE,
    );
  }

  get labelCreate(): string {
    return getLabelCreateDialog(CrudDialogTypeEnum.CREATE);
  }

  /** Normaliza un valor numérico de fila: >= 0 o null (RF-EXP-11). */
  private num(v: unknown): number | null {
    if (v === null || v === undefined || v === '') return null;
    const n = Number(v);
    return isFinite(n) && n >= 0 ? n : null;
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  accept(): void {
    const value = this.createForm.getRawValue();
    const filas = this.filas.map((f) => ({
      descripcion: f.descripcion ?? '',
      viajes: this.num(f.viajes),
      produccion: this.num(f.produccion),
      kmRecorridos: this.num(f.kmRecorridos),
      distTiro: this.num(f.distTiro),
      hrasProd: this.num(f.hrasProd),
      tiempoEstacionado: this.num(f.tiempoEstacionado),
      tiempoMovimiento: this.num(f.tiempoMovimiento),
      tiempoLimpieza: this.num(f.tiempoLimpieza),
    }));
    const dataPayload = {
      vehiculo: {
        numero: value.vehiculoNumero || null,
        tipo: value.vehiculoTipo || null,
        marca: value.vehiculoMarca || null,
        chapa: value.vehiculoChapa || null,
        capacidad: this.num(value.vehiculoCapacidad),
      },
      filas,
    };

    if (this.data.createType === CrudDialogTypeEnum.CREATE) {
      const payload: IHojaRutaCreate = {
        year: value.year,
        month: value.month,
        entityCode: value.entityCode || undefined,
        brigade: value.brigade || undefined,
        data: dataPayload,
      };
      this.service.createHojaRuta(payload).subscribe({
        next: () => {
          this.snackBarService?.openSnackBar(GlobalFormInputsMessage.CREATE_SUCCESSFUL);
          this.dialogRef.close(true);
        },
        error: () => {
          this.snackBarService?.openSnackBar(GlobalFormInputsMessage.CREATE_ERROR, 'error');
        },
      });
    } else {
      const payload: IHojaRutaUpdate = {
        id: this.data.obj.id,
        year: value.year,
        month: value.month,
        entityCode: value.entityCode || undefined,
        brigade: value.brigade || undefined,
        data: dataPayload,
      };
      this.service.updateHojaRuta(payload).subscribe({
        next: () => {
          this.snackBarService?.openSnackBar(GlobalFormInputsMessage.UPDATE_SUCCESSFUL);
          this.dialogRef.close(true);
        },
        error: () => {
          this.snackBarService?.openSnackBar(GlobalFormInputsMessage.UPDATE_ERROR, 'error');
        },
      });
    }
  }
}
