export interface IInvDepreciationCreate {
  entityCode: string;
  sigla: string;
  year: string;
  initialValue: number;
  appraisalValue: number;
  majorRepairCost: number;
  accumulatedDepreciation: number;
}
