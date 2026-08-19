import { OilApplicationType } from './oil.interface';
import { IOilType } from '@feature/components/oil-type/interface/oil-type.interface';

export interface IOilCreate {
  name: string;
  applicationType: OilApplicationType;
  oilTypeId: IOilType;
  description?: string;
  manufacturer?: string;
  partNumber?: string;
  viscosityGrade?: string;
}
