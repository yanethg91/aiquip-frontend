import { IUomType } from './uom-tyoe.interface';

export interface IUom {
  readonly id: string;
  readonly uomType: IUomType;
}
