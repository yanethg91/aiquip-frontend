import { IUom } from '@feature/components/equipment/interface/uom.interface';

export interface IEquipmentBattery {
  readonly amount: number;
  readonly amperage: number;
  readonly voltage: number;
}

export interface IEquipmentWheel {
  readonly amount: number;
  readonly measure: number;
  readonly rin: number;
}

export interface IEquipmentEngine {
  readonly brandModel: string;
  readonly power: number;
  readonly serialNumber: string;
  readonly uom: IUom;
  readonly engineType: IEngineType;
}

export interface IEngineType {
  readonly id: string;
  readonly name: string;
  readonly initials: string;
}
