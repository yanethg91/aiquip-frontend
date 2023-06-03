import { FormControl } from '@angular/forms';

export interface ICreateFormTechStates {
  id: FormControl<string | null>;
  acronym: FormControl<string | null>;
}
