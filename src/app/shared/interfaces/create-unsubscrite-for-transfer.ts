import { FormControl } from '@angular/forms';

export interface ICreateFormUnsubscrbeForTransfer {
  saleValue: FormControl<string | null>;
  replacement: FormControl<string | null>;
  capRepair: FormControl<string | null>;
  applicantDirectorRol: FormControl<string | null>;
  applicantContRol: FormControl<string | null>;
  legalPerson: FormControl<string | null>;
  province: FormControl<string | null>;
  interestedDirectorRol: FormControl<string | null>;
  interestedContRol: FormControl<string | null>;
  reason: FormControl<string | null>;
}
