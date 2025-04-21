export interface IDepreciationInterface {
  equipmentId: string;
  initialValue: number;
  bookValue: number;
  rateDepreciation: number;
  accumulatedDepreciation: number;
  residualValue: number;
  equipment: {
    noInventary: string;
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
