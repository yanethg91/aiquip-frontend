export interface IInvOperatorAssignmentUpdate {
  id: string;
  entityCode: string;
  operatorName: string;
  laborFile?: string;
  fromDate: Date;
  toDate?: Date;
}
