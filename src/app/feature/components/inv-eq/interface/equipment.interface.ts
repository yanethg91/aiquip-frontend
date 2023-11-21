import { IClasEq } from '@feature/components/clas-eq/interface/clas-eq.interface';

export interface IEquipment {
  readonly id: string;
  readonly classifier: IClasEq;
  readonly noInventary: number;
  readonly original: boolean;
  readonly vin: string;
  readonly tuition: string;
  readonly sNumber: string;
  readonly fundamental: number;
  //   readonly uomPF: IUom;
  readonly manofactureYear: number;
  readonly startUp: number;
  readonly adqValue: number;
  readonly weigth: number;
  //   readonly uomW: IUom;
  readonly useLife: number;
  readonly price: number;
  readonly weigthG: number;
  //   readonly uomWG: IUom;
  readonly sobservation: string;
  readonly sNumberE: string;
  readonly brandModelE: string;
  readonly power: number;
  //  readOnly powerUom: IUom;
  readonly extent: string;
  readonly rin: string;
  readonly quantityT: string;
  readonly voltage: number;
  readonly amperage: number;
  readonly quantityB: number;
  // readonly classifier: Classifier;
  // readonly  currentSituation: CurrentSituation;
  // readonly  technicalState: TechnicalState;
  // readonly  province: Province;
  // readonly  legalPerson: LegalPerson;
  // readonly brand: Brand; // Cambiar a tipo brand
  // readonly equipmentType: EquipmentType
  readonly brand: string; // Cambiar a tipo brand y acceder mediante brand.name
  readonly province: string; // Cambiar por province y acceder mediante province.country.name
  readonly technicalState: string; // Cambiar por TechnicalState y acceder por technicalState.name
  readonly currentSituation: string; // Cambiar por currentSituation y acceder por currentSituation.name
  readonly legalPerson: string; // Cambiar por LegalPerson y acceder mediante legalPerson.name
  readonly equipmentType: string; // cambiar por EquipmentType y acceder mediante equipmentType.name
}
