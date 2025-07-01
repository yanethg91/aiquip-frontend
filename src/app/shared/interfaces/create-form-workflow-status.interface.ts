import { FormControl } from '@angular/forms';

export interface ICreateFormWorkflowStatus {
  name: FormControl<string | null>;
  typeId: FormControl<number | null>;
}
