export interface IAuditLog {
  readonly id: string;
  readonly entityCode: string;
  readonly action: string;
  readonly tableName: string;
  readonly recordId: string;
  readonly oldValues?: any;
  readonly newValues?: any;
  readonly userId: string;
  readonly createdAt: Date;
}
