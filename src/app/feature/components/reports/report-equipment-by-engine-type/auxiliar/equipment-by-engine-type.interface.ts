export interface IEquipmentByEngineTypeInterface {
  noInventary: number;
  classifier: {
    machineryType: {
      name: string;
    };
    brand: {
      name: string;
    };
    model: {
      name: string;
    };
  };
  legalPerson: {
    name: string;
  };
}
