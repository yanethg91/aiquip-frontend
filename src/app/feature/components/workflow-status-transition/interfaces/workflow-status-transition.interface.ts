import { ILegalPersonInterface } from '@feature/components/workflow-status-transition/interfaces/legal-person.interface';

export interface IWorkflowStatusTransition {
  readonly id: string;
  // readonly techDischarge: boolean;
  // readonly transfExtStructure: boolean;
  // readonly transfAnotherOsde: boolean;
  // readonly transfStructureSameOsde: boolean;
  // readonly transfUebSameStructure: boolean;
  readonly initialWorkflowStatus: IInitialWorkflowStatus;
  readonly finalWorkflowStatus: IFinalWorkflowStatus;
  readonly techLowTypes: ITechLowType[];
  readonly legalPersons: ILegalPersonInterface[];
}

export interface ITechLowType {
  readonly id: string;
  readonly name: string;
  readonly typeId: number;
}

export interface IInitialWorkflowStatus {
  readonly id: string;
  readonly name: string;
}

export interface IFinalWorkflowStatus {
  readonly id: string;
  readonly name: string;
}
