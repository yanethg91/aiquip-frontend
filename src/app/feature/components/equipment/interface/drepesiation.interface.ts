import { IEquipment } from './equipment.interface';

export interface IDepresiation {
  readonly id: string;
  readonly month: string;
  readonly year: number;
  readonly depreciation: number;
  readonly currentValue: number;
  readonly equipment: IEquipment;
}
