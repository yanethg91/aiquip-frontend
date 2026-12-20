import { FormControl } from '@angular/forms';

export interface ICreateFormUserRole {
  userName: FormControl<string>;
  role: FormControl<string>;
  entityCode: FormControl<string>;
  isActive: FormControl<boolean>;
}
