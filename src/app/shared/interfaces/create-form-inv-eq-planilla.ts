import { FormControl } from '@angular/forms';

export interface ICreateFormPlanillaInv {
  id: FormControl<string | null>;
  person: FormControl<string | null>;
  position: FormControl<string | null>;
}
