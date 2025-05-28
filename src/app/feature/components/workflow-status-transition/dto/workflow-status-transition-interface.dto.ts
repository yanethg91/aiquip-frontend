import { IWorkflowStatus } from '@feature/components/workflow-status/interfaces/workflow-status.interface';
import { ITechLowType } from '@feature/components/workflow-status-transition/interfaces/workflow-status-transition.interface';
import { ILegalPersonInterface } from '@feature/components/workflow-status-transition/interfaces/legal-person.interface';

export interface IWorkflowStatusTransitionInterface {
  id: string;
  initialWorkflowStatus: IWorkflowStatus | undefined;
  finalWorkflowStatus: IWorkflowStatus | undefined;
  techLowTypes: ITechLowType[] | undefined;
  selectedLegalPersons: ILegalPersonInterface[] | undefined;
}
