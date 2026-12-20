export interface IInvDecommissioningDocument {
  readonly id: string;
  readonly entityCode: string;
  readonly sigla: string;
  readonly documentType: string;
  readonly content?: string;
  readonly documentDate: Date;
  readonly filePath?: string;
}
