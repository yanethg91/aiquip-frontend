export interface IInvEquipment {
  readonly id: string;
  readonly entityCode: string;
  readonly sigla: string;
  readonly inventoryNumber: string;
  readonly uaNumber?: string;
  readonly serialNumber?: string;
  readonly motorSerial?: string;
  readonly chassisNumber?: string;
  readonly gpsNumber?: string;
}
