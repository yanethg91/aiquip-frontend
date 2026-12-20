export interface IInvOperatorAssignment {
  readonly id: string;
  readonly entityCode: string;
  readonly operatorName: string;
  readonly laborFile?: string;
  readonly fromDate: Date;
  readonly toDate?: Date;
}
