import { FormControl } from '@angular/forms';

export interface ICreateFormNotification {
  title: FormControl<string>;
  message: FormControl<string>;
  type: FormControl<string>;
  userId: FormControl<string>;
  read: FormControl<boolean>;
}
