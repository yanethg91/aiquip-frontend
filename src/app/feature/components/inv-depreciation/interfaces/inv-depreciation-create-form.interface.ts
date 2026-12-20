import { FormControl } from '@angular/forms';

export interface ICreateFormInvDepreciation {
  entityCode: FormControl<string>;
  sigla: FormControl<string>;
  year: FormControl<string>;
  initialValue: FormControl<number>;
  appraisalValue: FormControl<number>;
  majorRepairCost: FormControl<number>;
  accumulatedDepreciation: FormControl<number>;
}
