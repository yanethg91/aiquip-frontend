import { IHojaRutaFila, IHojaRutaVehiculo } from './hoja-ruta.interface';

export interface IHojaRutaCreate {
  entityCode?: string;
  year?: string;
  month?: string;
  brigade?: string;
  data?: { vehiculo?: IHojaRutaVehiculo; filas?: IHojaRutaFila[] };
}
