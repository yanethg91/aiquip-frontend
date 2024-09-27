export interface IEquipmentByEntityAndBrandInterface {
  legalPerson: string;
  brand: string;
  count: number;
}

export interface IEquipmentReportData {
  noInventary?: number;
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
    machineryType: {
      name: string;
    };
  };
}
