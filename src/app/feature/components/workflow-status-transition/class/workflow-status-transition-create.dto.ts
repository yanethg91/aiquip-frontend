import { IWorkflowStatusTransition } from '../interfaces/workflow-status-transition.interface';

export class WorkflowStatusTransitionCreateDto {
  public techDischarge: boolean;
  public transfExtStructure: boolean;
  public transfAnotherOsde: boolean;
  public transfStructureSameOsde: boolean;
  public transfUebSameStructure: boolean;
  public initialWorkflowStatusId: string;
  public finalWorkflowStatusId: string;

  constructor(element?: Partial<IWorkflowStatusTransition>) {
    this.techDischarge = element?.techDischarge ?? false;
    this.transfAnotherOsde = element?.transfAnotherOsde ?? false;
    this.transfExtStructure = element?.transfExtStructure ?? false;
    this.transfStructureSameOsde = element?.transfStructureSameOsde ?? false;
    this.transfUebSameStructure = element?.transfUebSameStructure ?? false;
    this.initialWorkflowStatusId = element?.initialWorkflowStatus?.id ?? '';
    this.finalWorkflowStatusId = element?.finalWorkflowStatus?.id ?? '';
  }
}
