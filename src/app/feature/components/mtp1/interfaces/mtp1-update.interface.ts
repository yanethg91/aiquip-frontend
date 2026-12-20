export interface IMtp1Update {
  id: number;
  sigla?: string;
  planYear?: string;
  previousTwoYears?: any[];
  firstSemesterCurrent?: any[];
  estimatedCurrentYear?: any[];
  estimatedPlanYear?: any[];
  plannedServices?: any[];
  pendingRGs?: any[];
  status?: 'DRAFT' | 'APPROVED' | 'EXECUTED';
}
