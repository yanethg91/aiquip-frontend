export interface IAuditLogUpdate {
  id: string;
  entityCode: string;
  action: string;
  tableName: string;
  recordId: string;
  oldValues?: any;
  newValues?: any;
  userId: string;
  createdAt: Date;
}
