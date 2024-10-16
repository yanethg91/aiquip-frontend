export interface IEquipmentByEntityAndBrandInterface {
  legalPerson: string;
  brand: string;
  count: number;
  reeup?: string;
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
