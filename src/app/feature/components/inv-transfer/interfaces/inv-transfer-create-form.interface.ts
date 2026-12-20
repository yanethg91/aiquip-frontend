import { FormControl } from '@angular/forms';

export interface ICreateFormInvTransfer {
  entityCode: FormControl<string>;
  sigla: FormControl<string>;
  transferType: FormControl<string>;
  fromUeb: FormControl<string | null>;
  toUeb: FormControl<string | null>;
  fromCompany: FormControl<string | null>;
  toCompany: FormControl<string | null>;
}
