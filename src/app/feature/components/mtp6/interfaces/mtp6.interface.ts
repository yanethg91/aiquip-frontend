export interface IMtp6 {
  readonly id: number;
}

export interface IMtp6Create {
}

export interface IMtp6Update {
  id: number;
}

/** RF-MNT-18: estimado de próxima RG y estado de vencimiento de un equipo. */
export interface IRgVencida {
  readonly sigla: string;
  readonly rgAcumulado: number;
  readonly objetivo: number | null;
  readonly indiceMeses: number;
  readonly fechaUltimaRG: string | null;
  readonly fechaEstimadaProximaRG: string | null;
  readonly vencida: boolean;
  readonly mensaje: string;
  readonly semestre: number;
  readonly year: string;
}
