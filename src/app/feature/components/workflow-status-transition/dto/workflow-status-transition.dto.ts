export interface IWorkflowStatusTransitionDto {
  initialWorkflowStatusId: string;
  finalWorkflowStatusId: string;
  techLowTypeIds: string[];
  legalPersonIds: string[];
}
