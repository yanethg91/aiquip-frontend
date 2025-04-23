import { FormControl } from '@angular/forms';

export interface ICreateWorkflowStatusTransition {
  techDischarge: FormControl<boolean | null>;
  transfExtStructure: FormControl<boolean | null>;
  transfAnotherOsde: FormControl<boolean | null>;
  transfStructureSameOsde: FormControl<boolean | null>;
  transfUebSameStructure: FormControl<boolean | null>;
}
