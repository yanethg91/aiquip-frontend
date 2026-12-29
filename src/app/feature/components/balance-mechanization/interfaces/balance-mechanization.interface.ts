/** RF-BAL-12: línea por actividad del informe de mecanización. */
export interface IMechanizationLine {
  readonly actividad: string;
  readonly utMecanizada: number;
  readonly utManual: number;
  readonly utTotal: number;
  readonly gradoMecanizacion?: number;
  /** Valor de la actividad ejecutada mecanizadamente (pesos, certificaciones de obras). */
  readonly valorMecanizado?: number | null;
}

export interface IBalanceMechanization {
  readonly id: string;
  readonly entityCode?: string;
  readonly year: string;
  readonly activities: IMechanizationLine[];
  readonly notes?: string;
}

export interface IMechanizationSummary {
  readonly entityCode?: string;
  readonly year: string;
  readonly totalActividades: number;
  readonly totalUTMecanizada: number;
  readonly totalUTManual: number;
  readonly totalUT: number;
  readonly gradoMecanizacion?: number;
  readonly gradoMecanizacionPct?: number;
  /** Suma de valorMecanizado de las actividades (pesos). */
  readonly valorMecanizadoTotal?: number | null;
}

export interface IMechanizationConsolidated {
  readonly year: string;
  readonly uebs: IMechanizationSummary[];
  readonly total: IMechanizationSummary;
}
