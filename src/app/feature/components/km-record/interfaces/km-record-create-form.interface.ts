import { FormControl } from '@angular/forms';

export interface ICreateFormKmRecord {
  equipmentId: FormControl<string>;
  date: FormControl<string>;
  kmDia: FormControl<number>;
  tripCount: FormControl<number | null>;
  capacityTons: FormControl<number | null>;
  notes: FormControl<string | null>;
}
