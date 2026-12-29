export interface IWorkOrderC32AUpdate {
  id: string;
  entityCode: string;
  year: string;
  month: string;
  brigade: string;
  /** RF-EXP-12: km del día, transporte y causales/interrupciones (payload data del backend). */
  data?: {
    kmDia?: number;
    tripCount?: number;
    capacityTons?: number;
    /** RF-EXP-04: tiempos por causal (RG, MTO, TRAS, ORG, OTROS). */
    causalesTiempos?: { causal: string; horas: number }[];
    /** RF-EXP-05: interrupciones con claves oficiales (ROT, LL, FT, FO, ESP.T, OC). */
    interrupciones?: { clave: string; horas: number; descripcion?: string }[];
  };
}
