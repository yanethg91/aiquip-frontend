import { FormControl } from '@angular/forms';

export interface ICreateFormAnalysisC35 {
  year: FormControl<string>;
  month: FormControl<string>;
  brigade: FormControl<string>;
  chargeableTimeByWork: FormControl<any | null>;
  chargeableTimeByEquipment: FormControl<any | null>;
  tariffApplied: FormControl<number | null>;
  verticalBalancing: FormControl<any | null>;
  horizontalBalancing: FormControl<any | null>;
}
