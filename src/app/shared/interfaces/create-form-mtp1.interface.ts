import { FormControl } from '@angular/forms';

export interface ICreateFormMtp1 {
  sigla: FormControl<string | null>;
  planYear: FormControl<string | null>;
  status: FormControl<string | null>;
}
