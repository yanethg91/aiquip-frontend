export interface IIndicatorDashboardCreate {
  entityCode: string;
  indicatorName: string;
  value: number;
  target?: number;
  year: string;
}
