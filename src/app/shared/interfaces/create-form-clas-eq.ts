import { FormControl } from '@angular/forms';

export interface ICreateFormClasEq {
  id: FormControl<string | null>;
  country: FormControl<string | null>;
  trademark: FormControl<string | null>;
  model: FormControl<string | null>;
  typeEq: FormControl<string | null>;
  typeMachine: FormControl<string | null>;
}
