export interface IWorkflowStatusTransition {
  readonly id: string;
  readonly techDischarge: string;
  readonly transfExtStructure: string;
  readonly transfAnotherOsde: string;
  readonly transfStructureSameOsde: string;
  readonly transfUebSameStructure: string;
  readonly initialWorkflowStatus: string;
  readonly finalWorkflowStatus: string;
}
