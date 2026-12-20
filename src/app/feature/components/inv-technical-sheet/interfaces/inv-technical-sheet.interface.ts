export interface IInvTechnicalSheet {
  readonly id: string;
  readonly entityCode: string;
  readonly sigla: string;
  readonly baseParameters?: any;
  readonly motorBrand?: string;
  readonly motorModel?: string;
  readonly motorPower?: number;
  readonly motorSerial?: string;
}
