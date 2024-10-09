export interface IReport411FieldsInterface {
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
  province: string;
  fundamental: number;
  uomPF: string;
  pri: number;
  art: number;
  hab: number;
  may: number;
  mtz: number;
  vlc: number;
  cfg: number;
  ssp: number;
  cav: number;
  cmg: number;
  ltu: number;
  hol: number;
  gra: number;
  scu: number;
  gtm: number;
  ijv: number;
  edad: number;
}

export interface IReport411Data {
  noInventary: number;
  tuition: string;
  sNumber: number;
  manofactureYear: number;
  initialValue: number;
  fundamental: number;
  uomPF: {
    name: string;
  };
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
  province: {
    name: string;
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
