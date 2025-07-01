import { AbstractControl, FormControl } from '@angular/forms';
import { IWorkflowStatus } from '@feature/components/workflow-status/interfaces/workflow-status.interface';
import { ITechLowType } from '@feature/components/workflow-status-transition/interfaces/workflow-status-transition.interface';
import { ILegalPersonInterface } from '@feature/components/workflow-status-transition/interfaces/legal-person.interface';

export interface ICreateFormWorkflowStatusTransition {
  [key: string]: AbstractControl<any, any>;
  initialWorkflowStatus: FormControl<IWorkflowStatus>;
  finalWorkflowStatus: FormControl<IWorkflowStatus>;
  techLowTypes: FormControl<ITechLowType[]>;
  selectedLegalPersons: FormControl<ILegalPersonInterface[]>;
}
