import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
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
import { MatSelectModule } from '@angular/material/select';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatIconModule } from '@angular/material/icon';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { WorkOrderC32AService } from '../work-order-c32a.service';
import { CreateDialogData } from '@shared/interfaces/create-dialog-data.interface';
import { TitleComponent } from '@shared/components/title/title.component';
import { getLabelCreateDialog } from '@shared/constants/create-dialog.constant';
import { CrudDialogTypeEnum } from '@shared/enums/dialog.enum';
import { GlobalFormInputsMessage } from '@shared/enums/globals-form-messages.enum';
import { SnackBarService } from '@core/components/snack-bar/snack-bar.service';
import { ICreateFormWorkOrderC32A } from '../interfaces/work-order-c32a-create-form.interface';
import { IWorkOrderC32ACreate } from '../interfaces/work-order-c32a-create.interface';
import { IWorkOrderC32AUpdate } from '../interfaces/work-order-c32a-update.interface';
import { FormValidationErrorNameEnum } from '@shared/enums/form-validation-error-name.enum';

/**
 * RF-EXP-04/05: causales de tiempos no efectivos (RG, MTO, TRAS, ORG, OTROS)
 * y claves de interrupción del registro diario (ROT, LL, FT, FO, ESP.T, OC).
 * El backend valida las claves y normaliza "ESP.T" a ESP_T.
 */
const CAUSALES_TIEMPOS = ['RG', 'MTO', 'TRAS', 'ORG', 'OTROS'];
const CLAVES_INTERRUPCION = ['ROT', 'LL', 'FT', 'FO', 'ESP.T', 'OC'];

@Component({
  selector: 'ai-work-order-c32a-modal',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss'],
  standalone: true,
  providers: [WorkOrderC32AService],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatIconModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatSelectModule,
    MatTooltipModule,
    MatDialogModule,
    TitleComponent,
  ],
})
export class AddComponent {
  createForm = new FormGroup<ICreateFormWorkOrderC32A>({
    entityCode: new FormControl<string>('', { nonNullable: true }),
    year: new FormControl<string>('', { nonNullable: true }),
    month: new FormControl<string>('', { nonNullable: true }),
    brigade: new FormControl<string>('', { nonNullable: true }),
    // RF-EXP-12: km recorridos del dia y datos de transporte (>= 0)
    kmDia: new FormControl<number | null>(null, { validators: [Validators.min(0)] }),
    tripCount: new FormControl<number | null>(null, { validators: [Validators.min(0)] }),
    capacityTons: new FormControl<number | null>(null, { validators: [Validators.min(0)] }),
  });

  // RF-EXP-04: filas de tiempos por causal del registro diario.
  causales = new FormArray<FormGroup>([]);
  // RF-EXP-05: filas de interrupciones con clave oficial.
  interrupciones = new FormArray<FormGroup>([]);

  causalesList = CAUSALES_TIEMPOS;
  clavesList = CLAVES_INTERRUPCION;

  globalFormInputsMessage = GlobalFormInputsMessage;
  formValidationErrorNameEnum = FormValidationErrorNameEnum;

  get entityCode() {
    return this.createForm.controls['entityCode'];
  }

  get year() {
    return this.createForm.controls['year'];
  }

  get month() {
    return this.createForm.controls['month'];
  }

  get brigade() {
    return this.createForm.controls['brigade'];
  }

  constructor(
    private service: WorkOrderC32AService,
    public dialogRef: MatDialogRef<AddComponent>,
    private snackBarService: SnackBarService,
    @Inject(MAT_DIALOG_DATA) public data: CreateDialogData,
  ) {
    if (this.data.createType === CrudDialogTypeEnum.EDIT && this.data.obj) {
      this.createForm.patchValue({
        entityCode: this.data.obj.entityCode,
        year: this.data.obj.year,
        month: this.data.obj.month,
        brigade: this.data.obj.brigade,
        kmDia: this.data.obj.data?.kmDia ?? null,
        tripCount: this.data.obj.data?.tripCount ?? null,
        capacityTons: this.data.obj.data?.capacityTons ?? null,
      });
      // RF-EXP-04/05: carga las filas tipadas del registro existente.
      for (const c of this.data.obj.causalesTiempos ?? []) {
        this.causales.push(this.causalRow(c.causal, c.horas));
      }
      for (const i of this.data.obj.interrupciones ?? []) {
        this.interrupciones.push(this.interrupcionRow(i.clave, i.horas, i.descripcion ?? ''));
      }
    }
  }

  private causalRow(causal: string = 'RG', horas: number | null = null): FormGroup {
    return new FormGroup({
      causal: new FormControl<string>(causal, { nonNullable: true }),
      horas: new FormControl<number | null>(horas, {
        validators: [Validators.min(0), Validators.max(24)],
      }),
    });
  }

  private interrupcionRow(clave: string = 'ROT', horas: number | null = null, descripcion = ''): FormGroup {
    return new FormGroup({
      clave: new FormControl<string>(clave, { nonNullable: true }),
      horas: new FormControl<number | null>(horas, {
        validators: [Validators.min(0), Validators.max(24)],
      }),
      descripcion: new FormControl<string>(descripcion, { nonNullable: true }),
    });
  }

  addCausal(): void {
    this.causales.push(this.causalRow());
  }

  removeCausal(index: number): void {
    this.causales.removeAt(index);
  }

  addInterrupcion(): void {
    this.interrupciones.push(this.interrupcionRow());
  }

  removeInterrupcion(index: number): void {
    this.interrupciones.removeAt(index);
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

  /** Construye el payload data: km/transporte + causales + interrupciones. */
  private buildDataPayload(): Record<string, unknown> | undefined {
    const { kmDia, tripCount, capacityTons } = this.createForm.getRawValue();
    const causales = this.causales.controls
      .map((g) => ({
        causal: String(g.get('causal')?.value ?? 'RG'),
        horas: Number(g.get('horas')?.value ?? 0),
      }))
      .filter((c) => !isNaN(c.horas) && c.horas >= 0);
    const interrupciones = this.interrupciones.controls
      .map((g) => ({
        clave: String(g.get('clave')?.value ?? 'ROT'),
        horas: Number(g.get('horas')?.value ?? 0),
        descripcion: String(g.get('descripcion')?.value ?? '').trim() || undefined,
      }))
      .filter((i) => !isNaN(i.horas) && i.horas >= 0);

    const hayKm = kmDia != null || tripCount != null || capacityTons != null;
    // En edición, el registro puede traer causales/interrupciones previas:
    // se envían siempre para permitir borrarlas todas.
    const hayCausales = causales.length > 0 || !!this.data.obj?.causalesTiempos?.length;
    const hayInterrupciones = interrupciones.length > 0 || !!this.data.obj?.interrupciones?.length;
    if (!hayKm && !hayCausales && !hayInterrupciones) return undefined;

    const payload: Record<string, unknown> = {};
    // Preserva el resto de claves del payload existente (compatibilidad).
    Object.assign(payload, this.data.obj?.data ?? {});
    if (kmDia != null) payload['kmDia'] = kmDia;
    if (tripCount != null) payload['tripCount'] = tripCount;
    if (capacityTons != null) payload['capacityTons'] = capacityTons;
    if (hayCausales) payload['causalesTiempos'] = causales;
    if (hayInterrupciones) payload['interrupciones'] = interrupciones;
    return payload;
  }

  accept(): void {
    const dataPayload = this.buildDataPayload();
    if (this.data.createType === CrudDialogTypeEnum.CREATE) {
      const { kmDia, tripCount, capacityTons, ...base } = this.createForm.getRawValue();
      this.service
        .createWorkOrderC32A({
          ...base,
          ...(dataPayload ? { data: dataPayload } : {}),
        } as IWorkOrderC32ACreate)
        .subscribe({
          next: () => {
            this.snackBarService?.openSnackBar(GlobalFormInputsMessage.CREATE_SUCCESSFUL);
            this.dialogRef.close(true);
          },
          error: () => {
            this.snackBarService?.openSnackBar(GlobalFormInputsMessage.CREATE_ERROR, 'error');
          },
        });
    } else {
      const { kmDia, tripCount, capacityTons, ...base2 } = this.createForm.getRawValue();
      this.service
        .updateWorkOrderC32A({
          id: this.data.obj.id,
          ...base2,
          ...(dataPayload ? { data: dataPayload } : {}),
        } as IWorkOrderC32AUpdate)
        .subscribe({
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
