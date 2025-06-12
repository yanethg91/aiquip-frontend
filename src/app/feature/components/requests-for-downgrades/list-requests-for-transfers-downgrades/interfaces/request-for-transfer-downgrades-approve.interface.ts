export interface IRequestForTransferDowngradesApprove {
  readonly ids: string[] | undefined;
  readonly securityUserData: ISecurityUserData | null;
}

export interface IRawJsonData {
  readonly id: string;
  readonly fullName: string;
  readonly email: string;
  readonly firstName: string;
  readonly lastName: string;
  readonly password: string;
  readonly active: boolean;
  readonly userType: string;
  readonly legalPersonDetails: {
    readonly id: string;
    readonly name: string;
  };
  readonly roles: [{ readonly name: string }];
}

export interface ISecurityUserData {
  readonly id: string;
  readonly fullName: string;
  readonly email: string;
  readonly firstName: string;
  readonly lastName: string;
  readonly password: string;
  readonly active: boolean;
  readonly userType: string;
  readonly legalPersonDetails: ILegalPersonDetails;
  readonly roles: ISecurityRole[];
}

export interface ILegalPersonDetails {
  readonly id: string;
  readonly name: string;
}

export interface ISecurityRole {
  readonly name: string;
}
