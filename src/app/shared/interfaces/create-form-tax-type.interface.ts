import { FormControl } from '@angular/forms';

export interface ICreateFormTaxType {
  code: FormControl<string | null>;
  name: FormControl<string | null>;
  annualAmount: FormControl<number | null>;
  description: FormControl<string | null>;
}