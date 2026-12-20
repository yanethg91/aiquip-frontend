import { FormControl } from '@angular/forms';

export interface ICreateFormInvComponent {
  entityCode: FormControl<string>;
  sigla: FormControl<string>;
  componentType: FormControl<string>;
  componentSerial: FormControl<string | null>;
  componentState: FormControl<string | null>;
  deliveryDate: FormControl<Date | null>;
}
