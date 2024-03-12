import { ITypesMotor } from '@feature/components/types-motor/interfaces/types-motor.interface';
import { IUOM } from '@shared/interfaces/uom.interface';

export interface IEngineData {
  id: string;
  engineType: ITypesMotor;
  serialNumber: string;
  brandModel: string;
  power: number;
  uom: IUOM;
}
