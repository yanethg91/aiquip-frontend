import { OilApplicationType } from '@feature/components/oil/interfaces/oil.interface';

export interface IFuelNomenclator {
  id: string;
  name: string;
}

export interface IGreaseNomenclator {
  id: string;
  name: string;
}

export interface IOilNomenclator {
  id: string;
  name: string;
  applicationType?: string;
}
