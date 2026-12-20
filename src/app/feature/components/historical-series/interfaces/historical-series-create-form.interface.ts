import { FormControl } from '@angular/forms';

export interface ICreateFormHistoricalSeries {
  entityCode: FormControl<string>;
  year: FormControl<string>;
  indicator: FormControl<string>;
  value: FormControl<number>;
}
