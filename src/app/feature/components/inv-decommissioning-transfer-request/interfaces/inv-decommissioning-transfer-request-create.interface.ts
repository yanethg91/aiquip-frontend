export interface IInvDecommissioningTransferRequestCreate {
  entityCode: string;
  sigla: string;
  transferVariant: string;
  reason?: string;
  status: string;
  requestDate: Date;
  approverName?: string;
  approvalDate?: Date;
}
