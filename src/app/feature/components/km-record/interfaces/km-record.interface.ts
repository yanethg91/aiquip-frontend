export interface IKmRecord {
  readonly id: string;
  readonly equipmentId: string;
  readonly date: string;
  readonly year: string;
  readonly month: string;
  readonly kmDia: number;
  readonly tripCount?: number;
  readonly capacityTons?: number;
  readonly notes?: string;
}

/** RF-EXP-12: acumulado mensual recalculable (solo lectura). */
export interface IKmAcumuladoMes {
  readonly equipmentId: string;
  readonly year: string;
  readonly month: string;
  readonly kmAcumuladoMes: number;
  readonly diasRegistrados: number;
}
