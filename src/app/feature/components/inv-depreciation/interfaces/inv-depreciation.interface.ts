export interface IInvDepreciation {
  readonly id: string;
  readonly entityCode: string;
  readonly sigla: string;
  readonly year: string;
  readonly initialValue: number;
  readonly appraisalValue: number;
  readonly majorRepairCost: number;
  readonly accumulatedDepreciation: number;
}
