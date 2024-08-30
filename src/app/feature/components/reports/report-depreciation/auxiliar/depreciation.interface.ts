export interface IDepreciationInterface {
  equipmentId: string;
  initialValue: number;
  bookValue: number;
  rateDepreciation: number;
  accumulatedDepreciation: number;
  residualValue: number;
  equipment: {
    sNumber: string;
    classifier: {
      equipmentType: {
        name: string;
      };
      brand: {
        name: string;
      };
      model: {
        name: string;
      };
    };
  };
}
