import { FormControl } from '@angular/forms';

export interface ICreateFormSalaryScale {
  code: FormControl<string | null>;
  name: FormControl<string | null>;
  grade: FormControl<string | null>;
  hourlyRate: FormControl<number | null>;
  includesCharges: FormControl<boolean | null>;
  effectiveDate: FormControl<Date | null>;
}