export interface IInvDecommissioningRequest {
  readonly id: string;
  readonly entityCode: string;
  readonly sigla: string;
  readonly cause: string;
  readonly components?: string;
  readonly attachments?: string;
  readonly status: string;
  readonly requestDate: Date;
  readonly approverName?: string;
  readonly approvalDate?: Date;
}
