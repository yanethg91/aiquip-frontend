import { AbstractControl, FormControl } from '@angular/forms';
import { IActSit } from '@feature/components/act-sit/interfaces/act-sit.interface';
import { IClasEq } from '@feature/components/clas-eq/interface/clas-eq.interface';
import { ITechStates } from '@feature/components/tech-states/interfaces/tech-states.interface';
import { IProvince } from './province.interface';
import { IUOM } from './uom.interface';
import { ILegalPerson } from '@shared/interfaces/legalPerson.interface';

export interface ICreateFormEquipment {
  [key: string]: AbstractControl<any, any>;
  noInventary: FormControl<number | undefined>;
  original: FormControl<boolean>;
  vin: FormControl<string>;
  tuition: FormControl<string>;
  sNumber: FormControl<string>;
  fundamental: FormControl<number | undefined>;
  uomPF: FormControl<IUOM | undefined>;
  manofactureYear: FormControl<number>;
  startUp: FormControl<number | undefined>;
  adqValue: FormControl<number | undefined>;
  weigth: FormControl<number | undefined>;
  initialValue: FormControl<number | undefined>;
  uomW: FormControl<IUOM | undefined>;
  useLife: FormControl<number | undefined>;
  price: FormControl<number | undefined>;
  weigthG: FormControl<number | undefined>;
  uomWG: FormControl<IUOM | undefined>;
  observation: FormControl<string>;
  // quantityB: FormControl<number>;
  classifier: FormControl<IClasEq>;
  currentSituation: FormControl<IActSit | undefined>;
  technicalState: FormControl<ITechStates | undefined>;
  province: FormControl<IProvince | undefined>;
  legalPerson: FormControl<ILegalPerson | undefined>;
}
