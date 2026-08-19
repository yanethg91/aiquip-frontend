import { CoefficientType } from './coefficient.interface';

export interface ICoefficientCreate {
  type: CoefficientType;
  name: string;
  value: number;
  description?: string;
}
