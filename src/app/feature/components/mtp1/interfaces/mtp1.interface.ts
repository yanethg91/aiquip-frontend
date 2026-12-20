export interface IMtp1 {
  readonly id: number;
  readonly sigla: string;
  readonly planYear: string;
  readonly previousTwoYears?: any[];
  readonly firstSemesterCurrent?: any[];
  readonly estimatedCurrentYear?: any[];
  readonly estimatedPlanYear?: any[];
  readonly plannedServices?: any[];
  readonly pendingRGs?: any[];
  readonly status: string;
  readonly approvedBy?: string;
  readonly approvedDate?: Date;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

export interface IMtp1Create {
  sigla: string;
  planYear: string;
  previousTwoYears?: any[];
  firstSemesterCurrent?: any[];
  estimatedCurrentYear?: any[];
  estimatedPlanYear?: any[];
  plannedServices?: any[];
  pendingRGs?: any[];
  status?: 'DRAFT' | 'APPROVED' | 'EXECUTED';
}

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
