import { FormControl } from '@angular/forms';

export interface ICreateFormTypesMotor {
  id: FormControl<string | null>;
  acronym: FormControl<string | null>;
}
