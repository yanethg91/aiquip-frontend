export interface IInvDecommissioningTransferRequest {
  readonly id: string;
  readonly entityCode: string;
  readonly sigla: string;
  readonly transferVariant: string;
  readonly reason?: string;
  readonly status: string;
  readonly requestDate: Date;
  readonly approverName?: string;
  readonly approvalDate?: Date;
}
