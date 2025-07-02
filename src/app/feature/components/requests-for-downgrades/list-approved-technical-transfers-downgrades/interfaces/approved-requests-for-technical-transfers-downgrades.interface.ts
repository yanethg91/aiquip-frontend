export interface IApprovedRequestsForTechnicalTransfersDowngrades {
  readonly id: string;
  readonly issuingLegalPerson: IApproveRequestLegalPerson;
  readonly equipment: IApprovedRequestEquipment;
  readonly province: IApproveRequestProvince;
  readonly requestDate: string;
  readonly state: IApprovedRequestWorkflowStatus;
}

export interface IApprovedRequestEquipment {
  readonly noInventary: number;
  readonly province: IApproveRequestProvince;
}

export interface IApproveRequestProvince {
  readonly name: string;
}

export interface IApproveRequestLegalPerson {
  readonly registryCode: string;
  readonly name: string;
}

export interface IApprovedRequestWorkflowStatus {
  readonly name: string;
}
