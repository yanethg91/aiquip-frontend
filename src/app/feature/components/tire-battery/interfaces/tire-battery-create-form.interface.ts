import { FormControl } from '@angular/forms';

export interface ICreateFormTireBattery {
  entityCode: FormControl<string>;
  year: FormControl<string>;
  month: FormControl<string>;
  brigade: FormControl<string>;
}
