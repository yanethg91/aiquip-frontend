export interface IReportOverdueRequests {
  id: string;
  name: string;
  requestDate: string;
  inventaryNumber: string;
  technicalRequestId?: string | null;
  transferRequestId?: string | null;
  requestType: string;
  state: string;
}
