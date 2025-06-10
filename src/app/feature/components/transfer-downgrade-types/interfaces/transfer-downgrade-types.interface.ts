export interface ITransferDowngradeTypes {
  readonly id: string;
  readonly typeId: number;
  readonly name: string;
}

export interface ILegalPersonParentOrganism {
  readonly id: string;
  readonly name: string;
}

export interface INacionDirectChild {
  readonly isChild: boolean;
}
