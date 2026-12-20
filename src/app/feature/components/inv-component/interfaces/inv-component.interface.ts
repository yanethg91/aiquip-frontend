export interface IInvComponent {
  readonly id: string;
  readonly entityCode: string;
  readonly sigla: string;
  readonly componentType: string;
  readonly componentSerial?: string;
  readonly componentState?: string;
  readonly deliveryDate?: Date;
}
