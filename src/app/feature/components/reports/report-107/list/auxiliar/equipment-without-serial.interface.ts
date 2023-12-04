export interface IEquipmentWithoutSerialInterface {
  code: string;
  noInventary: string;
  country: string;
  brand: string;
  brandModelE: string;
  technicalState: string;
  currentSituation: string;
  legalPerson: string;
}

export interface IEquipmentReportData {
  sNumber: string;
  equipmentType: string;
  noInventary: string;
  province: string;
  brand: string;
  classifier: {
    country: {
      name: string;
    };
    brand: {
      name: string;
    };
    equipmentType: {
      name: string;
    };
    code: string;
  };
  brandModelE: string;
  technicalState: ITechnicalState;
  currentSituation: ICurrentSituation;
  legalPerson: ILegalPerson;
}

export interface ILegalPerson {
  id: string;
  name: string;
  initials: string;
}

export interface ITechnicalState {
  id: string;
  name: string;
}

export interface ICurrentSituation {
  id: string;
  name: string;
}
