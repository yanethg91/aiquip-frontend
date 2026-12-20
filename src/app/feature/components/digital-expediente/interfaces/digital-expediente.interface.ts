export interface IDigitalExpediente {
  readonly id: string;
  readonly entityCode: string;
  readonly year: string;
  readonly documentType: string;
  readonly documentNumber: string;
  readonly filePath?: string;
}
