export interface IEquipmentByEntityAndBrandInterface {
  legalPerson: string;
  brand: string;
  count: number;
}

export interface IEquipmentReportData {
  legalPerson: {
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
