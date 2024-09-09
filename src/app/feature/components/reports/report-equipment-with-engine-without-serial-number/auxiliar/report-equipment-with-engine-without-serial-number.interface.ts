export interface IEquipementsWithEngineWithoutSerialNumber {
  code: number;
  noInventary: number;
  province: {
    country: {
      name: string;
    };
  };
  technicalState: {
    name: string;
  };
  classifier: {
    brand: {
      name: string;
    };
    model: {
      name: string;
    };
    equipmentType: {
      code: string;
      name: string;
    };
  };
  currentSituation: {
    name: string;
  };
  legalPerson: {
    name: string;
  };
}
