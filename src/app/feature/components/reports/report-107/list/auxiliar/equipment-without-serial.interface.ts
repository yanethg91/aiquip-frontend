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
  brandModelE: string;
  technicalState: string;
  currentSituation: string;
  legalPerson: ILegalPerson;
}

export interface ILegalPerson {
  id: string;
  name: string;
  initials: string;
}
