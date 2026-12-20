export interface IInvDecommissioningTransferRequestUpdate {
  id: string;
  entityCode: string;
  sigla: string;
  transferVariant: string;
  reason?: string;
  status: string;
  requestDate: Date;
  approverName?: string;
  approvalDate?: Date;
}
