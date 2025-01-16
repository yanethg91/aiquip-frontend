import { FormControl } from '@angular/forms';

export interface ICreateFormUnsubscrbeForTransfer {
  id: FormControl<string | null>;
  person: FormControl<string | null>;
  position: FormControl<string | null>;
  saleValue: FormControl<number | null>;
  replacement: FormControl<number | null>;
  capRepair: FormControl<number | null>;
  applicantDirectorRol: FormControl<string | null>;
  applicantContRol: FormControl<string | null>;
  interestedDirectorRol: FormControl<string | null>;
  interestedContRol: FormControl<string | null>;
  reason: FormControl<string | null>;
}
