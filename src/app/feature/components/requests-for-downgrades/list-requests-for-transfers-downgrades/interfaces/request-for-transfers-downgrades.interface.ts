export interface IRequestsForTransfersDowngrades {
  readonly id: string;
  readonly requestNumber: string;
  readonly requestDate: string;
  readonly saleValue: number;
  readonly replacement: number;
  readonly capRepair: number;
  readonly applicantDirectorRol: string;
  readonly applicantContRol: string;
  readonly interestedDirectorRol: string;
  readonly interestedContRol: string;
  readonly reason: string;
  readonly issuingLegalPerson: string;
  readonly receivingLegalPerson: string;
  readonly province: string;
  readonly state: string;
  readonly downgradeType: string;
  readonly equipment: string;
}

export interface ICreateRequestsForTransfersDowngrades {
  requestNumber: string;
  requestDate: string;
  saleValue: number;
  replacement: number;
  capRepair: number;
  applicantDirectorRol: string;
  applicantContRol: string;
  interestedDirectorRol: string;
  interestedContRol: string;
  reason: string;
  issuingLegalPerson: string;
  receivingLegalPerson: string;
  province: string;
  state: string | undefined;
  downgradeType: string | undefined;
  equipment: string;
}

export interface IResponseRequestsForTransfersDowngrades {
  createRequestForTransferDowngrade: {
    id: string;
    requestNumber: string;
    requestDate: string;
    saleValue: number;
    replacement: number;
    capRepair: number;
    applicantDirectorRol: string;
    applicantContRol: string;
    interestedDirectorRol: string;
    interestedContRol: string;
    reason: string;
    issuingLegalPerson: string;
    receivingLegalPerson: string;
    province: string;
    state: string;
    downgradeType: string;
    equipment: string;
  };
  loading: boolean;
}
