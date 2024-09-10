export interface IReport406FieldsInterface {
  codeEqType: number;
  initials: string;
  brand: string;
  model: string;
  noInventary: string;
  country: string;
  countryCode: string;
  tuition: string;
  technicalState: string;
  manofactureYear: number;
  initialValue: number;
  depreciation: number;
  sNumber: number;
  currentSituation: string;
  codeReeup: string;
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
  };
}
