import { FormControl } from '@angular/forms';

export interface ICreateFormAuditLog {
  entityCode: FormControl<string>;
  action: FormControl<string>;
  tableName: FormControl<string>;
  recordId: FormControl<string>;
  oldValues: FormControl<any | null>;
  newValues: FormControl<any | null>;
  userId: FormControl<string>;
  createdAt: FormControl<Date>;
}
