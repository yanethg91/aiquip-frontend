import { FormControl } from '@angular/forms';

export interface ICreateFormInvOperatorAssignment {
  entityCode: FormControl<string>;
  operatorName: FormControl<string>;
  laborFile: FormControl<string | null>;
  fromDate: FormControl<Date>;
  toDate: FormControl<Date | null>;
}
