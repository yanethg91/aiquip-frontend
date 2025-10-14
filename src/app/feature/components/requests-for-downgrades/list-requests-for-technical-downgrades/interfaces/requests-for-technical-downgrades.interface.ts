export interface IRequestsTechnicalDowngrades {
  readonly id: string;
  readonly requestDate: string;
  readonly approvalDate: string;
  readonly description: string;
  readonly techParams: string;
  readonly otherBasicParams: string;
  readonly attBasicParams: string;
  readonly madeBy: IMadeBy;
  readonly approvedBy: IApprovedBy;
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
  readonly downgradeType: IDowngradeType;
  readonly state: IState;
  readonly equipment: IEquipment;
}

export interface IEquipment {
  id: string;
  noInventary: number;
  province: IProvince;
  classifier: IClassifier;
  technicalState: ITechnicalState;
  legalPerson: ILegalPerson;
  equipmentEngine: IEquipmentEngine;
}

export interface ILegalPerson {
  id: string;
  name: string;
  registryCode: string;
}

export interface IEquipmentEngine {
  id: string;
  serialNumber: string;
}

export interface IState {
  id: string;
  name: string;
}

export interface IDowngradeType {
  id: string;
  name: string;
}

export interface IMadeBy {
  id: string;
  name: string;
}

export interface IApprovedBy {
  id: string;
  name: string;
}

export interface IProvince {
  id: string;
  name: string;
}

export interface IClassifier {
  id: string;
  country: ICountry;
  brand: IBrand;
  model: IModel;
  equipmentType: IEquipmentType;
}

export interface ICountry {
  id: string;
  name: string;
}

export interface IBrand {
  id: string;
  name: string;
}

export interface IModel {
  id: string;
  name: string;
}

export interface IEquipmentType {
  id: string;
  name: string;
  initials: string;
}

export interface ITechnicalState {
  id: string;
  name: string;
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
  downgradeType: string | undefined;
  state: string | undefined;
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
    downgradeType: string;
    state: string;
    equipment: string;
  };
  loading: boolean;
}
