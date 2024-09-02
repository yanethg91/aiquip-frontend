export interface IReport406Interface {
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
