export interface IIndicatorDashboardUpdate {
  id: string;
  entityCode: string;
  indicatorName: string;
  value: number;
  target?: number;
  year: string;
}
