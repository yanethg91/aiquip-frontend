import { FormControl } from '@angular/forms';

export interface ICreateFormFuelConsumption {
  entityCode: FormControl<string>;
  year: FormControl<string>;
  month: FormControl<string>;
  brigade: FormControl<string>;
}
