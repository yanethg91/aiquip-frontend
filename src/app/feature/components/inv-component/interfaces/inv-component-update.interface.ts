export interface IInvComponentUpdate {
  id: string;
  entityCode: string;
  sigla: string;
  componentType: string;
  componentSerial?: string;
  componentState?: string;
  deliveryDate?: Date;
}
