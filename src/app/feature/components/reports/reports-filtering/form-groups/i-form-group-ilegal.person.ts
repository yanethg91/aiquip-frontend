import { AbstractControl, FormControl } from '@angular/forms';
import { ILegalPerson } from '@feature/components/equipment/interface/legal-person.interface';
import { ILegalPersonInterface } from '@feature/components/reports/reports-filtering/interface/i-legal-person.interface';

export interface IFormGroupIlegalPerson {
  [key: string]: AbstractControl<any, any>;
  legalPerson: FormControl<ILegalPersonInterface>;
}
