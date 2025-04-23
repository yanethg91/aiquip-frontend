export interface IWorkflowStatusTransition {
  readonly id: string;
  readonly techDischarge: boolean;
  readonly transfExtStructure: boolean;
  readonly transfAnotherOsde: boolean;
  readonly transfStructureSameOsde: boolean;
  readonly transfUebSameStructure: boolean;
  readonly initialWorkflowStatusId: string;
  readonly finalWorkflowStatusId: string;
}
