import { FormControl } from '@angular/forms';
import { ILegalPerson } from './legalPerson.interface';

export interface ICreateFormUnsubscrbeForTransfer {
  saleValue: FormControl<string | null>;
  replacement: FormControl<string | null>;
  capRepair: FormControl<string | null>;
  applicantDirectorRol: FormControl<string | null>;
  applicantContRol: FormControl<string | null>;
  legalPerson: FormControl<ILegalPerson | undefined>;
  interestedDirectorRol: FormControl<string | null>;
  interestedContRol: FormControl<string | null>;
  reason: FormControl<string | null>;
}
