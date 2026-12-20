import { FormControl } from '@angular/forms';

export interface ICreateFormInvWeeklyParalysis {
  entityCode: FormControl<string>;
  typeCode: FormControl<string>;
  weekNumber: FormControl<number>;
  year: FormControl<string>;
  totalInventory: FormControl<number>;
  paralyzedInventory: FormControl<number>;
  activePark: FormControl<number>;
}
