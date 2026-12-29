import { FormControl } from '@angular/forms';

export interface ICreateFormWorkOrderC32A {
  entityCode: FormControl<string>;
  year: FormControl<string>;
  month: FormControl<string>;
  brigade: FormControl<string>;
  kmDia: FormControl<number | null>;
  tripCount: FormControl<number | null>;
  capacityTons: FormControl<number | null>;
}
