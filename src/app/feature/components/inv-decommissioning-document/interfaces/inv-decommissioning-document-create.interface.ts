export interface IInvDecommissioningDocumentCreate {
  entityCode: string;
  sigla: string;
  documentType: string;
  content?: string;
  documentDate: Date;
  filePath?: string;
}
