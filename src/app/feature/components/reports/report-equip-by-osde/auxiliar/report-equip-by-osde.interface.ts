export interface IReportEquipByOsde {
  legalPerson: string;
  noInventary: string;
  code: string;
  equipmentType: string;
  initials: string;
  technicalState: string;
  currentSituation: string;
  count: number;
}

export interface IEquipmentReportData {
  noInventary: string;
  legalPerson: {
    id: string;
    name: string;
  };
  classifier: {
    code: string;
    equipmentType: {
      name: string;
      initials: string;
    };
  };
  currentSituation: {
    name: string;
  };
  technicalState: {
    name: string;
    initials: string;
  };
}

export interface ILegalPersonEquipmentCountInterface {
  id: string;
  name: string;
  equipmentCount: number;
  parentName?: string | null;
}
