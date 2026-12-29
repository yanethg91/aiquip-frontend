export interface ICausalTiempo {
  /** Causal del tiempo no efectivo: RG, MTO, TRAS, ORG, OTROS (RF-EXP-04). */
  causal: string;
  horas: number;
}

export interface IInterrupcion {
  /** Clave oficial de interrupción: ROT, LL, FT, FO, ESP.T, OC (RF-EXP-05). */
  clave: string;
  horas: number;
  descripcion?: string | null;
}

export interface IWorkOrderC32A {
  readonly id: string;
  readonly entityCode: string;
  readonly year: string;
  readonly month: string;
  readonly brigade: string;
  readonly data?: { kmDia?: number; tripCount?: number; capacityTons?: number };
  /** RF-EXP-04: tiempos por causal tipados desde el payload del backend. */
  readonly causalesTiempos?: ICausalTiempo[];
  /** RF-EXP-05: interrupciones con clave oficial tipadas desde el backend. */
  readonly interrupciones?: IInterrupcion[];
}
