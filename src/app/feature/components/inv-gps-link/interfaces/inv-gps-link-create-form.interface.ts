import { FormControl } from '@angular/forms';

export interface ICreateFormInvGpsLink {
  equipmentId: FormControl<string>;
  gpsNumber: FormControl<string>;
  dateFrom: FormControl<string>;
  dateTo: FormControl<string | null>;
  notes: FormControl<string | null>;
}
