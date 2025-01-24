import { FormControl } from '@angular/forms';

export interface ICreateFormTechUnsubscrbe {
  id: FormControl<string | null>;
  person: FormControl<string | null>;
  position: FormControl<string | null>;
  description: FormControl<string | null>;
  techParams: FormControl<string | null>;
  otherBasicParams: FormControl<string | null>;
  attBasicParams: FormControl<string | null>;
  madeBy: FormControl<string | null>;
  approvedBy: FormControl<string | null>;
  updatedDate: FormControl<string | null>;
  repairsNumber: FormControl<number | null>;
  stoppageDate: FormControl<string | null>;
  estimatedRepairCost: FormControl<number | null>;
  techEvaluation: FormControl<string | null>;
  economicEvaluation: FormControl<string | null>;
  commissionConclusions: FormControl<string | null>;
  destination: FormControl<string | null>;
  commissionPresident: FormControl<string | null>;
  commissionPresidentDate: FormControl<string | null>;
  generalDirector: FormControl<string | null>;
  generalDirectorDate: FormControl<string | null>;
  economicDirector: FormControl<string | null>;
  economicDirectorDate: FormControl<string | null>;
  equipmentDirector: FormControl<string | null>;
  equipmentDirectorDate: FormControl<string | null>;
  reparationEntityDirector: FormControl<string | null>;
  reparationEntityDirectorDate: FormControl<string | null>;
}
