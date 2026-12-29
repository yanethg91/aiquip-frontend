import { FormControl, FormGroup } from '@angular/forms';

/** Formulario del encabezado y vehículo de la Hoja de Ruta (RF-EXP-11). */
export interface ICreateFormHojaRuta {
  year: FormControl<string>;
  month: FormControl<string>;
  entityCode: FormControl<string>;
  brigade: FormControl<string>;
  vehiculoNumero: FormControl<string>;
  vehiculoTipo: FormControl<string>;
  vehiculoMarca: FormControl<string>;
  vehiculoChapa: FormControl<string>;
  vehiculoCapacidad: FormControl<number | null>;
}

export type HojaRutaForm = FormGroup<ICreateFormHojaRuta>;
