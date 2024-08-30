export type DepreciationType = {
  id: string;
  initialValue: number;
  bookValue: number;
  rateDepreciation: number;
  accumulatedDepreciation: number;
  residualValue: number;
  equipment: string;
  equipmentId: string;
};
