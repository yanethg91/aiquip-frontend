export interface IInvDecommissioningDocumentUpdate {
  id: string;
  entityCode: string;
  sigla: string;
  documentType: string;
  content?: string;
  documentDate: Date;
  filePath?: string;
}
