export interface IAuditLogCreate {
  entityCode: string;
  action: string;
  tableName: string;
  recordId: string;
  oldValues?: any;
  newValues?: any;
  userId: string;
  createdAt: Date;
}
