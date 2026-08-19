import { OilApplicationType } from './oil.interface';
import { IOilType } from '@feature/components/oil-type/interface/oil-type.interface';

export interface IOilUpdate {
  id: string;
  name?: string;
  applicationType?: OilApplicationType;
  oilTypeId?: string;
  description?: string;
  manufacturer?: string;
  partNumber?: string;
  viscosityGrade?: string;
}
