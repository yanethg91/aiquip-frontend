import { FormControl } from '@angular/forms';

export interface ICreateFormTechUnsubscrbe {
  id: FormControl<string | null>;
  person: FormControl<string | null>;
  position: FormControl<string | null>;
}
