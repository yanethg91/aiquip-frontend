import { FormControl } from '@angular/forms';

export interface ICreateFormEquipmentGroups {
  code: FormControl<string | null>;
  name: FormControl<string | null>;
  initials: FormControl<string | null>;
}
