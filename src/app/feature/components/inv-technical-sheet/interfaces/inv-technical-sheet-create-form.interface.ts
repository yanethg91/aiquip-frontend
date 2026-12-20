import { FormControl } from '@angular/forms';

export interface ICreateFormInvTechnicalSheet {
  entityCode: FormControl<string>;
  sigla: FormControl<string>;
  baseParameters: FormControl<any | null>;
  motorBrand: FormControl<string | null>;
  motorModel: FormControl<string | null>;
  motorPower: FormControl<number | null>;
  motorSerial: FormControl<string | null>;
}
