export interface IReportEquipmentWithoutSerialNumber {
  legalPerson: string;
  code: string;
  equipmentType: string;
  initials: string;
  country: string;
  brand: string;
  model: string;
  technicalState: string;
  currentSituation: string;
  count: number;
}

export interface IEquipmentReportData {
  legalPerson: {
    name: string;
  };
  classifier: {
    code: string;
    equipmentType: {
      name: string;
      initials: string;
    };
    country: {
      name: string;
    };
    brand: {
      name: string;
    };
    model: {
      name: string;
    };
  };
  currentSituation: {
    name: string;
  };
  technicalState: {
    name: string;
  };
}
