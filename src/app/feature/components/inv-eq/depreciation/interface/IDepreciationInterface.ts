export interface IDepreciationInterface {
  readonly initialValue: number;
  readonly bookValue: number;
  readonly rateDepreciation: number;
  readonly accumulatedDepreciation: number;
  readonly residualValue: number;
  readonly equipment: string;
}
