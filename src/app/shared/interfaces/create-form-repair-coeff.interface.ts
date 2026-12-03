import { FormControl } from '@angular/forms';
import { RepairCategory } from '@feature/components/exploitation/tarifa-horaria/repair-coeff/interface/repair-coeff.interface';

export interface ICreateFormRepairCoeff {
  code: FormControl<string | null>;
  name: FormControl<string | null>;
  value: FormControl<number | null>;
  category: FormControl<RepairCategory | null>;
}