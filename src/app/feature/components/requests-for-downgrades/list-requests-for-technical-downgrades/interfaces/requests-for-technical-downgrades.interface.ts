export interface IRequestsTechnicalDowngrades {
  readonly id: string;
  readonly requestDate: string;
  readonly approvalDate: string;
  readonly description: string;
  readonly techParams: string;
  readonly otherBasicParams: string;
  readonly attBasicParams: string;
  readonly madeBy: string;
  readonly approvedBy: string;
  readonly repairsNumber: number;
  readonly stoppageDate: string;
  readonly updatedDate: string;
  readonly estimatedRepairCost: number;
  readonly techEvaluation: string;
  readonly economicEvaluation: string;
  readonly commissionConclusions: string;
  readonly destination: string;
  readonly commissionPresident: string;
  readonly commissionPresidentDate: string;
  readonly generalDirector: string;
  readonly generalDirectorDate: string;
  readonly economicDirector: string;
  readonly economicDirectorDate: string;
  readonly equipmentDirector: string;
  readonly equipmentDirectorDate: string;
  readonly reparationEntityDirector: string;
  readonly reparationEntityDirectorDate: string;
  readonly state: string;
  readonly equipment: string;
}

export interface ICreateRequestsTechnicalDowngrades {
  requestDate: string;
  approvalDate: string;
  description: string;
  techParams: string;
  otherBasicParams: string;
  attBasicParams: string;
  madeBy: string;
  approvedBy: string;
  repairsNumber: number;
  stoppageDate: string;
  updatedDate: string;
  estimatedRepairCost: number;
  techEvaluation: string;
  economicEvaluation: string;
  commissionConclusions: string;
  destination: string;
  commissionPresident: string;
  commissionPresidentDate: string;
  generalDirector: string;
  generalDirectorDate: string;
  economicDirector: string;
  economicDirectorDate: string;
  equipmentDirector: string;
  equipmentDirectorDate: string;
  reparationEntityDirector: string;
  reparationEntityDirectorDate: string;
  state: string;
  equipment: string;
}

export interface IResponseRequestsTechnicalDowngrades {
  createRequestForTechnicalDowngrade: {
    id: string;
    requestDate: string;
    approvalDate: string;
    description: string;
    techParams: string;
    otherBasicParams: string;
    attBasicParams: string;
    madeBy: string;
    approvedBy: string;
    repairsNumber: number;
    stoppageDate: string;
    updatedDate: string;
    estimatedRepairCost: number;
    techEvaluation: string;
    economicEvaluation: string;
    commissionConclusions: string;
    destination: string;
    commissionPresident: string;
    commissionPresidentDate: string;
    generalDirector: string;
    generalDirectorDate: string;
    economicDirector: string;
    economicDirectorDate: string;
    equipmentDirector: string;
    equipmentDirectorDate: string;
    reparationEntityDirector: string;
    reparationEntityDirectorDate: string;
    state: string;
    equipment: string;
  };
  loading: boolean;
}
