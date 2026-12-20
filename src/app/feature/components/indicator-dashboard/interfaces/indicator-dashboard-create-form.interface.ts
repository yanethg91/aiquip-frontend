import { FormControl } from '@angular/forms';

export interface ICreateFormIndicatorDashboard {
  entityCode: FormControl<string>;
  indicatorName: FormControl<string>;
  value: FormControl<number>;
  target: FormControl<number | null>;
  year: FormControl<string>;
}
