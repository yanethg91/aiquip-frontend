import { FormControl } from '@angular/forms';

export interface ICreateFormDepreciation {
  initialValue: FormControl<number | null>;
  bookValue: FormControl<number | null>;
  rateToDepreciate: FormControl<number | null>;
  accumulatedDepreciation: FormControl<number | null>;
  residualValue: FormControl<number | null>;
}
