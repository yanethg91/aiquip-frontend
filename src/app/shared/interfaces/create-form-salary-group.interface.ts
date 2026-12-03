import { FormControl } from '@angular/forms';

export interface ICreateFormSalaryGroup {
  code: FormControl<string | null>;
  name: FormControl<string | null>;
  level: FormControl<number | null>;
  description: FormControl<string | null>;
}