import { FormControl } from '@angular/forms';

export interface ICreateFormTariff {
  year: FormControl<string>;
  month: FormControl<string>;
  brigade: FormControl<string>;
}
