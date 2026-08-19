import { CoefficientType } from './coefficient.interface';

export interface ICoefficientUpdate {
  id: string;
  type?: CoefficientType;
  name?: string;
  value?: number;
  description?: string;
}
