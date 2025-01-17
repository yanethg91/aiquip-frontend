export interface IRequestsForTechnicalDowngrades {
  readonly id: string;
  readonly inventaryNumber: string;
  readonly legalPersonCode: string;
  readonly legalPersonName: string;
  readonly province: string;
  readonly requestDate: string;
  readonly state: string;
  readonly equipment: string;
}

export interface ICreateRequestsForTechnicalDowngrades {
  inventaryNumber: string;
  legalPersonCode: string;
  legalPersonName: string;
  province: string;
  requestDate: string;
  state: string;
  equipment: string;
}
