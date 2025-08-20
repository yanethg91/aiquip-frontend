export interface IPeople {
  readonly id: string;
  readonly name: string;
  readonly position: string;
  readonly legalPerson: ILegalPersonPersonPosition | null;
}

export interface ILegalPersonPersonPosition {
  readonly id: string;
  readonly name: string;
}
