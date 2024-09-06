export interface IReport411Interface {
  legalPerson: string;
  tuition: string;
  fundamental: string;
  uomPF: string;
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
  tuition: string;
  fundamental: string;
  uomPF: {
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
}
