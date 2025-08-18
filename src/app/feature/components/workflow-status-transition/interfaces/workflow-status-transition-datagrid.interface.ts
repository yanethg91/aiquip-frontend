import {
  IFinalWorkflowStatus,
  IInitialWorkflowStatus,
  ITechLowType,
} from '@feature/components/workflow-status-transition/interfaces/workflow-status-transition.interface';
import { ILegalPersonInterface } from '@feature/components/workflow-status-transition/interfaces/legal-person.interface';

export interface IWorkflowStatusTransitionDatagrid {
  readonly id: string;
  readonly initialWorkflowStatus: IInitialWorkflowStatus;
  readonly finalWorkflowStatus?: IFinalWorkflowStatus | null;
  readonly techLowType: ITechLowType;
  readonly legalPersons: ILegalPersonInterface[];
}
