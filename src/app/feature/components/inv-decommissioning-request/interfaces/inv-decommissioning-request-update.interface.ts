export interface IInvDecommissioningRequestUpdate {
  id: string;
  entityCode: string;
  sigla: string;
  cause: string;
  components?: string;
  attachments?: string;
  status: string;
  requestDate: Date;
  approverName?: string;
  approvalDate?: Date;
}
