export enum CoefficientType {
  RESIDUAL_VALUE = 'RESIDUAL_VALUE',
  FIRE_INSURANCE_PREMIUM = 'FIRE_INSURANCE_PREMIUM',
  AVERAGE_POWER = 'AVERAGE_POWER',
  HANDLING_LOSS = 'HANDLING_LOSS',
  MOTOR_OIL = 'MOTOR_OIL',
  MAINTENANCE_REPAIR = 'MAINTENANCE_REPAIR',
  UTILITY = 'UTILITY',
}

export const COEFFICIENT_TYPE_LABELS: Record<CoefficientType, string> = {
  [CoefficientType.RESIDUAL_VALUE]: 'Valor Residual',
  [CoefficientType.FIRE_INSURANCE_PREMIUM]: 'Prima Media contra Incendios',
  [CoefficientType.AVERAGE_POWER]: 'Potencia Media',
  [CoefficientType.HANDLING_LOSS]: 'Pérdida de Manipulación',
  [CoefficientType.MOTOR_OIL]: 'Aceite del Motor',
  [CoefficientType.MAINTENANCE_REPAIR]: 'Mantenimiento y Reparaciones',
  [CoefficientType.UTILITY]: 'Utilidad',
};

export interface ICoefficient {
  readonly id: string;
  readonly type: CoefficientType;
  readonly name: string;
  readonly value: number;
  readonly description?: string;
}
