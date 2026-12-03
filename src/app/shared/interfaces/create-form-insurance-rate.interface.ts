import { FormControl } from '@angular/forms';

export interface ICreateFormInsuranceRate {
  code: FormControl<string | null>;
  name: FormControl<string | null>;
  rate: FormControl<number | null>;
  effectiveDate: FormControl<Date | null>;
}