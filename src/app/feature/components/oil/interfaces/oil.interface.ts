import { IOilType } from './oil-type.interface';

export enum OilApplicationType {
  MOTOR = 'MOTOR',
  HYDRAULIC = 'HYDRAULIC',
  TRANSMISSION = 'TRANSMISSION',
}

export const OIL_APPLICATION_TYPE_LABELS: Record<OilApplicationType, string> = {
  [OilApplicationType.MOTOR]: 'Motor',
  [OilApplicationType.HYDRAULIC]: 'Hidráulico',
  [OilApplicationType.TRANSMISSION]: 'Transmisión',
};

export interface IOil {
  readonly id: string;
  readonly name: string;
  readonly applicationType: OilApplicationType;
  readonly oilType: IOilType;
  readonly description?: string;
  readonly manufacturer?: string;
  readonly partNumber?: string;
  readonly viscosityGrade?: string;
}
