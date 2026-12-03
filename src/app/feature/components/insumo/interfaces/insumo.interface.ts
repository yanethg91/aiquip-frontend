export enum InsumoClassification {
  COMBUSTIBLE = 'COMBUSTIBLE',
  GRASA = 'GRASA',
  ACEITE_MOTOR = 'ACEITE_MOTOR',
  ACEITE_HIDRAULICO = 'ACEITE_HIDRAULICO',
  ACEITE_TRANSMISION = 'ACEITE_TRANSMISION',
}

export function getInsumoClassificationLabel(
  classification: InsumoClassification,
): string {
  const labels: Record<InsumoClassification, string> = {
    [InsumoClassification.COMBUSTIBLE]: 'Combustible',
    [InsumoClassification.GRASA]: 'Grasa',
    [InsumoClassification.ACEITE_MOTOR]: 'Aceite de Motor',
    [InsumoClassification.ACEITE_HIDRAULICO]: 'Aceite Hidraulico',
    [InsumoClassification.ACEITE_TRANSMISION]: 'Aceite de Transmision',
  };
  return labels[classification] ?? classification;
}

export interface IInsumo {
  id: string;
  description: string;
  classification: InsumoClassification;
  currentPrice?: number;
}

export interface IInsumoPrice {
  id: string;
  price: number;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  insumoId: string;
}
