import { AbstractControl, FormControl } from '@angular/forms';
import { IWorkflowStatus } from '@feature/components/workflow-status/interfaces/workflow-status.interface';

export interface ICreateFormWorkflowStatusTransition {
  [key: string]: AbstractControl<any, any>;
  techDischarge: FormControl<boolean | null>;
  transfExtStructure: FormControl<boolean | null>;
  transfAnotherOsde: FormControl<boolean | null>;
  transfStructureSameOsde: FormControl<boolean | null>;
  transfUebSameStructure: FormControl<boolean | null>;
  initialWorkflowStatus: FormControl<IWorkflowStatus>;
  finalWorkflowStatus: FormControl<IWorkflowStatus>;
}
