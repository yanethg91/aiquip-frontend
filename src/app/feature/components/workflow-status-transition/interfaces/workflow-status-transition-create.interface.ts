import { FormControl } from '@angular/forms';

export interface IWorkflowStatusTransitionCreate {
  techDischarge: boolean;
  transfExtStructure: boolean;
  transfAnotherOsde: boolean;
  transfStructureSameOsde: boolean;
  transfUebSameStructure: boolean;
}
