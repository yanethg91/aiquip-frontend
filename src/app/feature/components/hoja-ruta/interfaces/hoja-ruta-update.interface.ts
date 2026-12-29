import { IHojaRutaFila, IHojaRutaVehiculo } from './hoja-ruta.interface';

export interface IHojaRutaUpdate {
  id: string;
  entityCode?: string;
  year?: string;
  month?: string;
  brigade?: string;
  data?: { vehiculo?: IHojaRutaVehiculo; filas?: IHojaRutaFila[] };
}
