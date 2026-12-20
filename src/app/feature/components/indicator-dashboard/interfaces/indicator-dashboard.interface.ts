export interface IIndicatorDashboard {
  readonly id: string;
  readonly entityCode: string;
  readonly indicatorName: string;
  readonly value: number;
  readonly target?: number;
  readonly year: string;
}
