export interface IInvGpsLink {
  readonly id: string;
  readonly equipmentId: string;
  readonly gpsNumber: string;
  readonly dateFrom: string;
  readonly dateTo?: string;
  readonly notes?: string;
}
