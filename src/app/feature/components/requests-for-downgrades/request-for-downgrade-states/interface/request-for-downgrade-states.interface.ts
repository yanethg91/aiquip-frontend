export interface IRequestForDowngradeStates {
  readonly id: string;
  readonly techLowType: ITechLow;
}

export interface ITechLow {
  readonly typeId: number;
  readonly name: string;
}
