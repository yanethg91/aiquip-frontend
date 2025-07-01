export interface IWorkflowStatusTransitionCreateDto {
  initialWorkflowStatusId: string;
  finalWorkflowStatusId: string;
  techLowTypeIds: string[];
  legalPersonIds: string[];
}

export interface IWorkflowStatusTransitionUpdateDto {
  id: string;
  initialWorkflowStatusId: string;
  finalWorkflowStatusId: string;
  techLowTypeIds: string[];
  legalPersonIds: string[];
}
