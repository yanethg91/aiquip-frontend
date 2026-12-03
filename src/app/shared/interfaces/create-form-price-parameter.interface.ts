import { FormControl } from '@angular/forms';

export interface ICreateFormPriceParameter {
  code: FormControl<string | null>;
  name: FormControl<string | null>;
  value: FormControl<number | null>;
  unit: FormControl<string | null>;
  effectiveDate: FormControl<Date | null>;
  source: FormControl<string | null>;
}