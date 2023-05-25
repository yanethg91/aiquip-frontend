import { FormControl } from '@angular/forms';

export interface ICreateFormEqGroups {
  id: FormControl<string | null>;
  name: FormControl<string | null>;
  acronym: FormControl<string | null>;
}
