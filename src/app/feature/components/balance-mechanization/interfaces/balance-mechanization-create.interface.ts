/** Línea de actividad del informe de mecanización (RF-BAL-12).
 *  valorMecanizado es opcional: si llega null el backend lo ignora. */
export interface IActivityLinePayload {
  actividad: string;
  utMecanizada: number;
  utManual: number;
  valorMecanizado?: number;
}

export interface IBalanceMechanizationCreate {
  entityCode?: string;
  year: string;
  activities: IActivityLinePayload[];
  notes?: string;
}
