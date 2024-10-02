export interface IReport406FieldsInterface {
  codeEqType: number;
  initials: string;
  brand: string;
  model: string;
  noInventary: string;
  country: string;
  classifierCode: string;
  tuition: string;
  technicalState: string;
  manofactureYear: number;
  initialValue: number;
  depreciation: number;
  sNumber: number;
  currentSituation: string;
  registryCode: string;
  legalPerson: string;
  entity: string;
  organism: string;
}

export interface IReport406Data {
  noInventary: number;
  tuition: string;
  sNumber: number;
  manofactureYear: number;
  initialValue: number;
  classifier: {
    code: string;
    equipmentType: {
      code: string;
      name: string;
      initials: string;
    };
    brand: {
      name: string;
    };
    model: {
      name: string;
    };
    country: {
      code: string;
      name: string;
    };
  };
  currentSituation: {
    name: string;
  };
  technicalState: {
    name: string;
  };
  legalPerson: {
    name: string;
    registryCode: string;
  };
}
