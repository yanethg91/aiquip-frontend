import { IActivityLinePayload } from './balance-mechanization-create.interface';

/** Línea de actividad del informe de mecanización (RF-BAL-12):
 *  valorMecanizado es opcional; si llega null el backend lo ignora. */
export interface IBalanceMechanizationUpdate {
  id: string;
  entityCode?: string;
  year?: string;
  activities?: IActivityLinePayload[];
  notes?: string;
}
