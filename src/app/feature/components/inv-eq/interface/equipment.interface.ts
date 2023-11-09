import { IClasEq } from '@feature/components/clas-eq/interface/clas-eq.interface';

export interface IEquipment {
  readonly id: string;
  readonly classifier: IClasEq;
  readonly noInventary: number;
  readonly original: boolean;
  readonly vin: string;
  readonly tuition: string;
  readonly sNumber: string;
  readonly fundamental: number;
  //   readonly uomPF: IUom;
  readonly manofactureYear: number;
  readonly startUp: number;
  readonly adqValue: number;
  readonly weigth: number;
  //   readonly uomW: IUom;
  readonly useLife: number;
  readonly price: number;
  readonly weigthG: number;
  //   readonly uomWG: IUom;
}
