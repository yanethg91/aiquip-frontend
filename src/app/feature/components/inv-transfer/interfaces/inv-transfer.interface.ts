export interface IInvTransfer {
  readonly id: string;
  readonly entityCode: string;
  readonly sigla: string;
  readonly transferType: string;
  readonly fromUeb?: string;
  readonly toUeb?: string;
  readonly fromCompany?: string;
  readonly toCompany?: string;
}
