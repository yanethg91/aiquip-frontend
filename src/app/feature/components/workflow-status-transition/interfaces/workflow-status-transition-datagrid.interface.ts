import {
  IFinalWorkflowStatus,
  IInitialWorkflowStatus,
  ITechLowType,
} from '@feature/components/workflow-status-transition/interfaces/workflow-status-transition.interface';

export interface IWorkflowStatusTransitionDatagrid {
  readonly id: string;
  readonly initialWorkflowStatus: IInitialWorkflowStatus;
  readonly finalWorkflowStatus: IFinalWorkflowStatus;
  readonly techLowType: ITechLowType;
}
