export interface IInvDepreciationUpdate {
  id: string;
  entityCode: string;
  sigla: string;
  year: string;
  initialValue: number;
  appraisalValue: number;
  majorRepairCost: number;
  accumulatedDepreciation: number;
}
