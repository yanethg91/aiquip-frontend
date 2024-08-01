export type DepreciationType = {
  id: string;
  initialValue: number;
  bookValue: number;
  rateToDepreciate: number;
  accumulatedDepreciation: number;
  residualValue: number;
  equipment: string;
};
