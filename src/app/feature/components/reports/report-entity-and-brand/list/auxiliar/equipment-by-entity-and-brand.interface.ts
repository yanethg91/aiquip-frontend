export interface IEquipmentByEntityAndBrandInterface {
  legalPerson: string;
  brand: string;
  count: number;
}

export interface IEquipmentReportData {
  legalPerson: {
    registryCode: string;
    name: string;
  };
  classifier: {
    brand: {
      name: string;
    };
    model: {
      name: string;
    };
  };
}
