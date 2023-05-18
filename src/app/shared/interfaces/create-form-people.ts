import { FormControl } from '@angular/forms';

export interface ICreateFormGroupPeople {
  id: FormControl<string | null>;
  charge: FormControl<string | null>;
}
