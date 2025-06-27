import { IProvince } from './province.interface';

export interface ILegalPerson {
  id: string;
  registryCode: string;
  initials: string;
  name: string;
  municipality: IMunicipality;
}

export interface IMunicipality {
  id: string;
  name: string;
  province: IProvince;
}

export interface ILegalPersonFullData {
  id: string;
  registryCode: string;
  initials: string;
  name: string;
  municipality: IMunicipality;
  parent: {
    id: string;
  };
}
