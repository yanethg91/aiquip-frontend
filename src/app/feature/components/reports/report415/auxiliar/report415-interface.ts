export interface IReport415FieldsInterface {
  code: number;
  equipmentType: string;
  equipmentCount: number;
  country: string;
  countryCount: number;
  brandCount: number;
  modelCount: number;
  useLife: number;
  avgUseLife: number;
  avgAge: number;
  fundamental: number;
  avgFundamental: number;
  avgPot: number;
  red04: number;
  red59: number;
  red1014: number;
  red14: number;
  initialValue: number;
  price: number;
  avgInitialValue: number;
  avgPrice: number;
  avgDep: number;
  technicalStateB: number;
  technicalStateR: number;
  technicalStateM: number;
}
export interface IReport415Data {
  classifier: {
    equipmentType: {
      name: string;
      code: number;
    };

    brand: {
      name: string;
    };

    model: {
      name: string;
    };

    country: {
      name: string;
    };
  };
  technicalState: {
    name: string;
  };

  useLife: number;
  fundamental: number;
  manofactureYear: number;
  initialValue: number;
  price: number;
}
