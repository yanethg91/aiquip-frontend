export interface IInvTransferCreate {
  entityCode: string;
  sigla: string;
  transferType: string;
  fromUeb?: string;
  toUeb?: string;
  fromCompany?: string;
  toCompany?: string;
}
